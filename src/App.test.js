import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

beforeAll(() => {
  window.scrollTo = jest.fn();
  window.HTMLElement.prototype.scrollIntoView = jest.fn();
});

function open(path) {
  render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>);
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

test('Projects links to published lecture notes and their Quartz source separately from coursework', () => {
  open('/projects');
  expect(screen.getByRole('link', { name: /NETS 4120/ }).href)
    .toBe('https://willdguo.github.io/quartz/NETS-4120-Lecture-Notes');
  expect(screen.getByRole('link', { name: 'Quartz repository' }).href)
    .toBe('https://github.com/willdguo/quartz');
  screen.getByRole('heading', { name: 'Course projects' });
  screen.getByRole('link', { name: 'Online regret minimization' });
});

test.each(['/', '/projects'])('links on %s open in a separate browsing context', path => {
  open(path);
  for (const link of screen.getAllByRole('link')) {
    expect(link.target).toBe('_blank');
    expect(link.relList.contains('noopener')).toBe(true);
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
