import { fireEvent, render, screen, within } from '@testing-library/react';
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
  expect(nav.getAllByRole('link').map(link => link.textContent)).toEqual(['Home', 'Projects']);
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

test.each(['/', '/projects'])('only outside web links open in a new tab on %s', path => {
  open(path);
  for (const link of screen.getAllByRole('link')) {
    if (link.protocol === 'https:' && link.origin !== window.location.origin) {
      expect(link.target).toBe('_blank');
      expect(link.relList.contains('noopener')).toBe(true);
    } else {
      expect(link.target).toBe('');
    }
  }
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
