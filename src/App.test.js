import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import { walkCount } from './components/RandomWalkBackground';

beforeAll(() => {
  window.scrollTo = jest.fn();
  window.HTMLElement.prototype.scrollIntoView = jest.fn();
});

function open(path) {
  return render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>);
}

test('the homepage links to Projects and retains numbered sections and paper resources', () => {
  open('/');
  const nav = within(screen.getByRole('navigation'));
  expect(nav.getAllByRole('link').map(link => link.textContent)).toEqual(['Home', 'Projects', 'Puzzles']);
  expect(nav.getByRole('link', { name: 'Projects' }).getAttribute('href')).toBe('/projects');
  expect(screen.getByRole('link', { name: 'Link to Publications' }).getAttribute('href')).toBe('#publications');
  screen.getByRole('link', { name: 'PDF' });
  screen.getByText(/EAS 5160/);
});

test('walks start only on entering Projects and ignore ordinary clicks', () => {
  const { container } = open('/');
  const walks = () => container.querySelectorAll('.random-walk-layer g');
  fireEvent.click(document.body);
  expect(walks()).toHaveLength(0);
  const projects = screen.getByRole('link', { name: 'Projects' });
  fireEvent.click(projects);
  const first = walks()[0];
  expect(first).toBeDefined();
  const start = Number(first.querySelector('circle').getAttribute('cx'));
  expect(Math.abs(start - window.innerWidth / 2)).toBeGreaterThan(window.innerWidth * .2);
  fireEvent.click(document.body);
  expect(walks()[0]).toBe(first);
  fireEvent.click(projects);
  expect(walks()[0]).not.toBe(first);
  fireEvent.click(within(screen.getByRole('navigation')).getByRole('link', { name: 'Home' }));
  expect(walks()).toHaveLength(0);
});

test('the walk count stays in range with a small, rapidly falling tail', () => {
  const counts = [0, 0, 0, 0];
  for (let i = 0; i < 10000; i++) counts[walkCount((i + .5) / 10000)]++;
  expect(counts).toEqual([0, 9800, 198, 2]);
});

test('after 100 steps a walk drops the oldest segment and keeps extending its head', () => {
  jest.useFakeTimers();
  const { container, unmount } = open('/projects');
  try {
    const walk = container.querySelector('.random-walk-layer g');
    const vertices = () => {
      const line = walk.querySelector('line');
      return [...walk.querySelector('polyline').getAttribute('points').split(' '),
        [line.getAttribute('x2'), line.getAttribute('y2')].join(',')];
    };
    act(() => { jest.advanceTimersByTime(15000); });
    const first = vertices();
    expect(first).toHaveLength(101);
    act(() => { jest.advanceTimersByTime(150); });
    expect(vertices().slice(0, -1)).toEqual(first.slice(1));
    act(() => { jest.advanceTimersByTime(30000); });
    expect(vertices()).toHaveLength(101);
    expect(vertices()).not.toEqual(first);
  } finally {
    unmount();
    jest.useRealTimers();
  }
});

test('Projects keeps the dated notes link separate from previews and opens Quartz in a new tab', () => {
  open('/');
  fireEvent.click(screen.getByRole('link', { name: 'Projects' }));
  const notes = screen.getByRole('link', { name: /NETS 4120/ });
  expect(notes.href).toBe('https://willdguo.github.io/quartz/NETS-4120-Lecture-Notes');
  expect(notes.target).toBe('_blank');
  screen.getByText('April 2024');
  expect(screen.queryByRole('link', { name: 'Quartz repository' })).toBeNull();
  expect(screen.queryByRole('button', { name: /Preview NETS/ })).toBeNull();
  screen.getByRole('heading', { name: 'Course projects' });
  screen.getByRole('link', { name: 'Online regret minimization' });
  fireEvent.click(within(screen.getByRole('navigation')).getByRole('link', { name: 'Home' }));
  screen.getByRole('heading', { name: 'William Guo' });
});

test.each(['/', '/projects', '/puzzles'])('external sites and project PDFs open in new tabs on %s', async path => {
  open(path);
  await screen.findByRole('heading', { level: 1 });
  for (const link of screen.getAllByRole('link')) {
    if ((link.protocol === 'https:' && link.origin !== window.location.origin) ||
        (path === '/projects' && link.pathname.endsWith('.pdf'))) {
      expect(link.target).toBe('_blank');
      expect(link.relList.contains('noopener')).toBe(true);
    } else {
      expect(link.target).toBe('');
    }
  }
});

test('puzzle anchors and shuffled order survive filtering, with fixed opening and closing puzzles', async () => {
  const { container } = open('/puzzles');
  await screen.findByRole('searchbox');
  const ids = () => Array.from(container.querySelectorAll('.puzzle'), item => item.id);
  const ordered = ids();
  expect(ordered.slice(0, 4)).toEqual(['puzzle-15', 'puzzle-21', 'puzzle-13', 'puzzle-11']);
  expect(ordered[ordered.length - 1]).toBe('puzzle-14');
  expect(screen.queryByText('Lateral Puzzles')).toBeNull();
  expect(screen.queryByText('Add a puzzle')).toBeNull();
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'Levine' } });
  expect(ids()).toEqual(['puzzle-29', 'puzzle-30']);
  fireEvent.click(screen.getByRole('button', { name: 'Clear filters' }));
  expect(ids()).toEqual(ordered);
});

test('the sidebar keeps search and difficulty across collections and restricts random picks', async () => {
  open('/puzzles');
  const search = await screen.findByRole('searchbox');
  fireEvent.change(search, { target: { value: 'pelican' } });
  fireEvent.click(screen.getByRole('button', { name: 'Hard' }));
  fireEvent.click(screen.getByRole('button', { name: /Lateral Thinking Puzzles/ }));
  expect(search.value).toBe('pelican');
  expect(screen.getByRole('button', { name: 'Hard' }).getAttribute('aria-pressed')).toBe('true');
  expect(screen.getAllByRole('row')).toHaveLength(1);
  fireEvent.click(screen.getByRole('button', { name: 'Random puzzle' }));
  expect(document.activeElement.id).toBe('puzzle-2');
  fireEvent.click(screen.getByRole('button', { name: 'Clear filters' }));
  expect(screen.getAllByRole('row')).toHaveLength(7);
});

test('the lateral puzzle opens with its statement only, and hints never reveal the answer', async () => {
  open('/puzzles#puzzle-31');
  const game = await screen.findByRole('row', { name: /Going Home/ });
  const row = within(game);
  expect(game.textContent).not.toMatch(/baseball|catcher/i);
  fireEvent.click(row.getByRole('button', { name: 'Hint' }));
  expect(row.getAllByRole('listitem')).toHaveLength(1);
  fireEvent.click(row.getByRole('button', { name: 'Next hint' }));
  expect(row.getAllByRole('listitem')).toHaveLength(2);
  expect(game.textContent).not.toMatch(/baseball|catcher/i);
  fireEvent.click(row.getByRole('button', { name: 'Answer' }));
  expect(game.textContent).toMatch(/baseball/);
});

test.each([
  ['/about', 'William Guo'],
  ['/research', 'Publications'],
  ['/teaching', 'Teaching'],
  ['/notes', 'Notes'],
])('former link %s still reaches its content', (path, heading) => {
  open(path);
  screen.getByRole('heading', { name: heading });
});
