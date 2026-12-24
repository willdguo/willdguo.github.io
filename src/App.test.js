import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

beforeAll(() => {
  window.scrollTo = jest.fn();
  window.HTMLElement.prototype.scrollIntoView = jest.fn();
});

function open(path) {
  render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>);
}

test('the combined homepage and projects are reachable from the same two links', () => {
  open('/?compare=c4');
  const nav = within(screen.getByRole('navigation'));
  expect(nav.getAllByRole('link').map(link => link.textContent)).toEqual(['Home', 'Projects']);
  expect(screen.getAllByRole('heading').map(heading => heading.textContent)).toEqual([
    'William Guo', 'Recent News', 'Publications',
    'Robust Sequential Learning in Random Order Networks', 'Teaching',
  ]);
  screen.getByRole('link', { name: 'PDF' });
  screen.getByText(/EAS 5160/);
  fireEvent.click(nav.getByRole('link', { name: 'Projects' }));
  screen.getByRole('heading', { name: 'Course notes' });
  screen.getByRole('heading', { name: 'Software' });
  fireEvent.click(nav.getByRole('link', { name: 'Home' }));
  screen.getByRole('heading', { name: 'William Guo' });
});

test.each([
  ['/about', 'William Guo'],
  ['/research', 'Publications'],
  ['/teaching', 'Teaching'],
  ['/notes', 'Course notes'],
])('former link %s still reaches its content', (path, heading) => {
  open(path);
  screen.getByRole('heading', { name: heading });
});
