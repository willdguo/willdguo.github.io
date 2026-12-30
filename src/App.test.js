import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import { rollFace } from './components/PuzzleEgg';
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

function clickDots(...values) {
  for (const n of values) {
    fireEvent.click(screen.getByRole('button', { name: n === 1 ? '1 dot' : n + ' dots' }));
  }
}

test('the bio flashes the dots without unlocking them and only 1, 2, 3 reveals the die', () => {
  const { container } = open('/');
  const clue = screen.getByRole('button', { name: 'puzzles' });
  expect(clue.closest('p').textContent).toContain('I enjoy bouldering, pickup soccer, playing the piano, and exchanging puzzles.');
  expect(container.querySelector('a[href="/puzzles"]')).toBeNull();
  fireEvent.click(clue);
  const hint = container.querySelectorAll('.pips.pulsing');
  expect(hint).toHaveLength(3);
  for (const group of hint) expect(group.getAttribute('style')).toBeNull();
  fireEvent.click(clue);
  expect(container.querySelector('.pips.pulsing')).not.toBe(hint[0]);
  expect(Array.from(container.querySelectorAll('.pips'), p => p.children.length)).toEqual([1, 2, 3]);
  expect(container.querySelector('.die-stage')).toBeNull();
  clickDots(1, 3, 2, 3);
  expect(container.querySelector('.die-stage')).toBeNull();
  clickDots(1, 2, 3);
  screen.getByRole('button', { name: 'Roll die' });
  expect(container.querySelector('a[href="/puzzles"]')).toBeNull();
});

test('the die samples its configured slots uniformly including repeated faces', () => {
  const slots = [1, 1, 1, 1, 2, 3, 4, 5, 6];
  const counts = Array(7).fill(0);
  for (let i = 0; i < 9000; i++) counts[rollFace(() => (i + .5) / 9000, slots)]++;
  expect(counts).toEqual([0, 4000, 1000, 1000, 1000, 1000, 1000]);
  expect(rollFace(() => 0, slots)).toBe(1);
  expect(rollFace(() => 1 - Number.EPSILON, slots)).toBe(6);
});

test.each([
  ['t1', 1200, 1200, true],
  ['t2', 1500, 1500, true],
  ['t3', 1650, 1000, false],
  ['t4', 1900, 1150, false],
])(
  '%s holds the face and waits for a click to open puzzles', async (egg, miss, win, countWin) => {
    const { container } = open('/?egg=' + egg);
    clickDots(1, 2, 3);
    const button = screen.getByRole('button', { name: 'Roll die' });
    const nav = within(screen.getByRole('navigation'));
    jest.useFakeTimers();
    const random = jest.spyOn(Math, 'random');
    const tick = ms => act(() => { jest.advanceTimersByTime(ms); });

    function checkRoll(draw, face) {
      random.mockReturnValue(draw);
      fireEvent.click(button);
      expect(container.querySelector('.die-stage.rolling')).not.toBeNull();
      tick(760);
      expect(container.querySelector('.die-stage.result')).not.toBeNull();
      expect(screen.getByRole('status').textContent).toBe('Rolled ' + face + '.');
      expect(container.querySelectorAll('.orbit-die > svg:first-child circle')).toHaveLength(face);
      expect(button.getAttribute('aria-disabled')).toBe('true');
      random.mockReturnValue(face === 1 ? .95 : .1);
      fireEvent.click(button);
      expect(!!container.querySelector('.hold-ring')).toBe(face !== 1 || countWin);
      tick((face === 1 ? win : miss) - 1);
      expect(container.querySelector('.die-stage.result')).not.toBeNull();
      expect(container.querySelector('a[href="/puzzles"]')).toBeNull();
      tick(1);
    }

    try {
      checkRoll(.95, 6);
      expect(container.querySelector('.die-stage.ready')).not.toBeNull();
      checkRoll(.85, 5);
      button.focus();
      checkRoll(.1, 1);
    } finally {
      random.mockRestore();
      jest.useRealTimers();
    }
    const link = screen.getByRole('link', { name: 'Puzzles' });
    expect(link.getAttribute('href')).toBe('/puzzles');
    expect(document.activeElement).toBe(link);
    expect(nav.queryByRole('link', { name: 'Puzzles' })).toBeNull();
    fireEvent.click(link);
    await screen.findByRole('heading', { name: 'Puzzles', level: 1 });
    expect(nav.getByRole('link', { name: 'Puzzles' }).getAttribute('aria-current')).toBe('page');
    fireEvent.click(nav.getByRole('link', { name: 'Home' }));
    expect(nav.queryByRole('link', { name: 'Puzzles' })).toBeNull();
    expect(container.querySelector('.die-stage')).toBeNull();
  }
);

test('switching previews cancels a pending reveal and preserves the unlock', () => {
  const { container } = open('/?egg=t1');
  clickDots(1, 2);
  fireEvent.click(screen.getByRole('button', { name: 'Show the Easter egg' }));
  expect(document.activeElement).toBe(screen.getByRole('button', { name: '3 dots' }));
  clickDots(3);
  jest.useFakeTimers();
  const random = jest.spyOn(Math, 'random').mockReturnValue(.1);
  try {
    fireEvent.click(screen.getByRole('button', { name: 'Roll die' }));
    act(() => { jest.advanceTimersByTime(760); });
    fireEvent.click(screen.getByRole('radio', { name: 'T4' }));
    act(() => { jest.advanceTimersByTime(3000); });
    expect(container.querySelector('.die-stage.t4.ready')).not.toBeNull();
    expect(container.querySelector('a[href="/puzzles"]')).toBeNull();
  } finally {
    random.mockRestore();
    jest.useRealTimers();
  }
});

test('preview controls replay a specific outcome without navigating or changing normal rolls', () => {
  open('/?egg=t3');
  clickDots(1, 2, 3);
  jest.useFakeTimers();
  try {
    fireEvent.click(screen.getByRole('button', { name: 'Test win' }));
    fireEvent.click(screen.getByRole('button', { name: 'Test miss' }));
    act(() => { jest.advanceTimersByTime(760); });
    expect(screen.getByRole('status').textContent).toBe('Rolled 1.');
    act(() => { jest.advanceTimersByTime(1000); });
    screen.getByRole('link', { name: 'Puzzles' });
    fireEvent.click(screen.getByRole('button', { name: 'Test miss' }));
    act(() => { jest.advanceTimersByTime(760); });
    expect(screen.getByRole('status').textContent).toBe('Rolled 6.');
    act(() => { jest.advanceTimersByTime(1650); });
    screen.getByRole('button', { name: 'Roll die' });
  } finally {
    jest.useRealTimers();
  }
});

test('the tab is scoped to the puzzle route including direct links and trailing slashes', async () => {
  open('/puzzles/?set=lateral#puzzle-3');
  await screen.findByRole('article', { name: 'A Cabin on a Mountain' });
  const nav = within(screen.getByRole('navigation'));
  expect(nav.getByRole('link', { name: 'Puzzles' }).getAttribute('aria-current')).toBe('page');
  fireEvent.click(nav.getByRole('link', { name: 'Projects' }));
  expect(nav.queryByRole('link', { name: 'Puzzles' })).toBeNull();
  fireEvent.click(nav.getByRole('link', { name: 'Home' }));
  expect(nav.queryByRole('link', { name: 'Puzzles' })).toBeNull();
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
  const balancer = screen.getByRole('link', { name: 'Matrix Mult. Runtime Balancer' });
  expect(balancer.pathname).toBe('/tools/complexity.html');
  screen.getByRole('button', { name: 'Enlarge Matrix Mult. Runtime Balancer' });
  const finding = screen.getByRole('link', { name: 'Levine Hat Problem' });
  expect(finding.pathname).toMatch(/\.pdf$/);
  expect(within(finding.closest('li')).getAllByRole('link').map(link => link.href))
    .toEqual([finding.href, 'https://github.com/willdguo/levine_hat_problem']);
  fireEvent.click(within(screen.getByRole('navigation')).getByRole('link', { name: 'Home' }));
  screen.getByRole('heading', { name: 'William Guo' });
});

test.each(['/', '/projects', '/puzzles'])('external sites, project PDFs and slides open in new tabs on %s', async path => {
  open(path);
  await screen.findByRole('heading', { level: 1 });
  for (const link of screen.getAllByRole('link')) {
    if ((link.protocol === 'https:' && link.origin !== window.location.origin) ||
        link.pathname.endsWith('.pdf')) {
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
  expect(ordered).toHaveLength(20);
  expect(new Set(ordered).size).toBe(20);
  for (const [first, second] of [[11, 12], [16, 17], [29, 30]]) {
    const index = ordered.indexOf('puzzle-' + first);
    expect(index).toBeGreaterThanOrEqual(0);
    expect(ordered[index + 1]).toBe('puzzle-' + second);
  }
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
  expect(document.querySelectorAll('.catalogue-list button')).toHaveLength(1);
  fireEvent.click(screen.getByRole('button', { name: 'Random puzzle' }));
  expect(screen.getByRole('article').id).toBe('puzzle-2');
  expect(screen.getByRole('article').classList.contains('chosen')).toBe(true);
  fireEvent.click(screen.getByRole('button', { name: 'Clear filters' }));
  expect(document.querySelectorAll('.catalogue-list button')).toHaveLength(7);
});

test('overall progress covers both collections even when filtered to one unsolved puzzle', async () => {
  const { container } = open('/puzzles');
  try {
    await screen.findByRole('searchbox');
    fireEvent.click(screen.getByRole('button', { name: 'Solved Heptominoes' }));
    fireEvent.click(screen.getByRole('button', { name: /Lateral Thinking Puzzles/ }));
    fireEvent.click(screen.getByRole('button', { name: /Gunpoint, hard/i }));
    fireEvent.click(screen.getByRole('button', { name: 'Solved Gunpoint' }));
    fireEvent.click(screen.getByRole('checkbox', { name: 'Unsolved only' }));
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'hotel' } });
    expect(document.querySelectorAll('.catalogue-list button')).toHaveLength(1);
    screen.getByText('2 of 27 puzzles solved overall');
    screen.getByText('25 left');
    const wheel = container.querySelector('.progress-wheel');
    expect(wheel.textContent).toContain('1/20');
    expect(wheel.textContent).toContain('1/7');
  } finally {
    localStorage.removeItem('willdguo.puzzles.solved');
  }
});

test('the lateral puzzle opens with its statement only, and hints never reveal the answer', async () => {
  open('/puzzles#puzzle-31');
  const game = await screen.findByRole('article');
  expect(game.id).toBe('puzzle-31');
  const row = within(game);
  expect(game.textContent).not.toMatch(/baseball|catcher/i);
  fireEvent.click(row.getByRole('button', { name: /^Hint/ }));
  fireEvent.click(row.getByRole('button', { name: /^Next hint/ }));
  expect(row.getByRole('log').querySelectorAll('.clue')).toHaveLength(2);
  expect(game.textContent).not.toMatch(/baseball|catcher/i);
  fireEvent.click(row.getByRole('button', { name: 'Give up' }));
  expect(game.textContent).not.toMatch(/baseball|catcher/i);
  fireEvent.click(row.getByRole('button', { name: 'Show answer' }));
  expect(game.textContent).toMatch(/baseball/);
});

const originalFetch = global.fetch;
afterEach(() => { global.fetch = originalFetch; });

test('the cabin round preserves history across puzzles and separates solutions from questions', async () => {
  global.fetch = jest.fn()
    .mockResolvedValueOnce({ ok: true, json: async () => ({ verdict: 'Yes' }) })
    .mockResolvedValueOnce({ ok: true, json: async () => ({ verdict: 'Correct' }) });
  open('/puzzles?set=lateral');
  const scene = await screen.findByRole('article', { name: 'A Cabin on a Mountain' });
  const round = within(scene);
  fireEvent.change(round.getByRole('textbox', { name: 'Your question' }), { target: { value: 'Was it a plane crash?' } });
  fireEvent.click(round.getByRole('button', { name: 'Ask' }));
  within(await round.findByRole('log')).getByText('Yes');
  expect(round.queryByText(/passenger cabin/)).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: /^The Hotel,/ }));
  fireEvent.click(screen.getByRole('button', { name: /^A Cabin on a Mountain,/ }));
  within(round.getByRole('log')).getByText('Yes');
  fireEvent.click(round.getByRole('button', { name: 'Solve it' }));
  fireEvent.change(round.getByRole('textbox', { name: 'Your solution' }), { target: { value: 'A plane crashed.' } });
  fireEvent.click(round.getByRole('button', { name: 'Submit solution' }));
  await round.findByText(/Solved!/);
  expect(JSON.parse(global.fetch.mock.calls[1][1].body)).toEqual({
    id: 3, mode: 'solve', message: 'A plane crashed.',
    history: [{ question: 'Was it a plane crash?', answer: 'Yes' }],
  });
  screen.getByText('0 of 27 puzzles solved overall');
});

test('the visible catalogue highlights the cabin and switches games', async () => {
  const { container } = open('/puzzles?set=lateral');
  const article = await screen.findByRole('article');
  expect(article.classList.contains('chosen')).toBe(true);
  const selected = () => container.querySelector('.catalogue-list button[aria-current="true"]').dataset.puzzleId;
  expect(selected()).toBe('3');
  expect(container.querySelectorAll('.catalogue-list button')).toHaveLength(7);
  expect(container.querySelectorAll('.catalogue-preview')).toHaveLength(7);
  expect(screen.queryByRole('radiogroup')).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: 'View puzzle catalogue' }));
  expect(document.activeElement.dataset.puzzleId).toBe('3');
  fireEvent.click(container.querySelector('[data-puzzle-id="31"]'));
  expect(article.id).toBe('puzzle-31');
  expect(selected()).toBe('31');
});

test('a quota error keeps the draft and suggests a friend or the copyable AI prompt', async () => {
  global.fetch = jest.fn().mockResolvedValue({ status: 429, json: async () => ({ error: 'daily' }) });
  open('/puzzles?set=lateral');
  const question = await screen.findByRole('textbox', { name: 'Your question' });
  fireEvent.change(question, { target: { value: 'Was it an accident?' } });
  fireEvent.click(screen.getByRole('button', { name: 'Ask' }));
  expect((await screen.findByRole('alert')).textContent).toMatch(/daily limit.*Copy Prompt.*your own AI.*friend/);
  expect(question.value).toBe('Was it an accident?');
  expect(screen.getByRole('button', { name: /Copy Prompt for/ }).disabled).toBe(false);
});

test('the lateral draft survives filtering to zero results or switching collections', async () => {
  open('/puzzles?set=lateral');
  const question = () => screen.getByRole('textbox', { name: 'Your question' });
  const search = await screen.findByRole('searchbox');
  fireEvent.change(question(), { target: { value: 'Was it an accident?' } });
  fireEvent.change(search, { target: { value: 'no-match-for-this' } });
  expect(screen.queryByRole('article')).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: 'Clear filters' }));
  fireEvent.click(screen.getByRole('button', { name: /Mathematical Puzzles/ }));
  fireEvent.click(screen.getByRole('button', { name: /Lateral Thinking Puzzles/ }));
  expect(question().value).toBe('Was it an accident?');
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
