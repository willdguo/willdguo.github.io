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

test('walk counts reserve one percent for four or more, halving at each count', () => {
  const counts = new Map();
  for (let i = 0; i < 100000; i++) {
    const n = walkCount((i + .5) / 100000);
    counts.set(n, (counts.get(n) || 0) + 1);
  }
  expect([1, 2, 3, 4, 5, 6].map(n => counts.get(n))).toEqual([59500, 38500, 1000, 500, 250, 125]);
  expect(walkCount(0)).toBe(1);
  expect(Number.isFinite(walkCount(1 - Number.EPSILON))).toBe(true);
});

test('the tail and its marker retract in sync with the head after 100 steps', () => {
  let frame;
  const raf = jest.spyOn(window, 'requestAnimationFrame').mockImplementation(callback => {
    frame = callback;
    return 1;
  });
  const { container, unmount } = open('/projects');
  try {
    const walk = container.querySelector('.random-walk-layer g');
    const path = walk.querySelector('polyline');
    const marker = walk.querySelector('circle');
    const vertices = () => path.getAttribute('points').trim().split(/\s+/)
      .map(pair => pair.split(',').map(Number));
    const tick = ms => act(() => frame(ms));
    const start = ['cx', 'cy'].map(attr => Number(marker.getAttribute(attr)));
    for (let i = 0; i <= 99; i++) tick(150 * i);
    tick(14950);
    expect(vertices()[0]).toEqual(start);
    tick(15000);
    const before = vertices();
    tick(15075);
    const halfway = vertices();
    expect(['cx', 'cy'].map(attr => Number(marker.getAttribute(attr)))).toEqual(halfway[0]);
    tick(15150);
    const after = vertices();
    for (const axis of [0, 1]) {
      expect(halfway[0][axis]).toBeCloseTo((before[0][axis] + after[0][axis]) / 2);
      expect(halfway.at(-1)[axis]).toBeCloseTo((before.at(-1)[axis] + after.at(-1)[axis]) / 2);
    }
    expect(after[0]).toEqual(before[1]);
    expect(halfway.slice(1, -1)).toEqual(before.slice(1, -1));
    for (let i = 102; i <= 301; i++) tick(150 * i);
    // At the boundary the next tip coincides with the last completed vertex.
    expect(vertices().slice(0, -1)).toHaveLength(101);
    expect(vertices()).not.toEqual(before);
  } finally {
    unmount();
    raf.mockRestore();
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
  expect(document.activeElement.classList.contains('selected-puzzle')).toBe(true);
  fireEvent.click(screen.getByRole('button', { name: 'Clear filters' }));
  expect(screen.getAllByRole('row')).toHaveLength(7);
});

test('overall progress covers both collections even when filtered to one unsolved puzzle', async () => {
  const { container } = open('/puzzles?compare=w1');
  try {
    await screen.findByRole('searchbox');
    fireEvent.click(screen.getByRole('button', { name: 'Solved Heptominoes' }));
    fireEvent.click(screen.getByRole('button', { name: /Lateral Thinking Puzzles/ }));
    fireEvent.click(screen.getByRole('button', { name: 'Solved Gunpoint' }));
    fireEvent.click(screen.getByRole('checkbox', { name: 'Unsolved only' }));
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'hotel' } });
    expect(container.querySelectorAll('.puzzle')).toHaveLength(1);
    for (const option of screen.getAllByRole('radio')) {
      fireEvent.click(option);
      screen.getByText('2 of 27 puzzles solved overall');
      const wheel = container.querySelector('.progress-wheel');
      expect(wheel.textContent).toContain('1/20');
      expect(wheel.textContent).toContain('1/7');
    }
  } finally {
    localStorage.removeItem('willdguo.puzzles.solved');
  }
});

test('the lateral puzzle opens with its statement only, and hints never reveal the answer', async () => {
  open('/puzzles#puzzle-31');
  const game = await screen.findByRole('row', { name: /He could not go home/ });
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
