import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

beforeAll(() => {
  window.scrollTo = jest.fn();
  window.HTMLElement.prototype.scrollIntoView = jest.fn();
});

function open(path) {
  render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>);
  return name => fireEvent.click(screen.getByRole('link', { name }));
}

test('the default layout exposes news, a paper and teaching with distinct biography and projects pages', () => {
  const visit = open('/');
  screen.getByRole('heading', { name: 'Recent news' });
  screen.getByRole('heading', { name: 'Teaching' });
  screen.getByRole('link', { name: 'PDF' });
  visit('About');
  screen.getByRole('heading', { name: 'Background' });
  visit('Research');
  screen.getByRole('heading', { name: 'Publications' });
  visit('Projects');
  screen.getByRole('heading', { name: 'Course notes' });
  screen.getByRole('heading', { name: 'Software' });
});

test('a layout change follows material between its own page and a section', () => {
  const visit = open('/teaching?compare=c2');
  const choose = name => fireEvent.click(screen.getByRole('radio', { name }));
  screen.getByRole('heading', { level: 1, name: 'Teaching' });
  choose(/C3/);
  screen.getByRole('heading', { level: 1, name: 'About' });
  screen.getByText(/EAS 5160/);
  visit('Notes');
  screen.getByRole('heading', { level: 1, name: 'Notes' });
  choose(/C4/);
  screen.getByRole('heading', { level: 1, name: 'Projects & notes' });
  screen.getByRole('link', { name: 'Online regret minimization' });
  visit('Teaching');
  screen.getByRole('heading', { level: 1, name: 'Teaching' });
});
