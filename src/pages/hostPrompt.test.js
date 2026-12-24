import { TextEncoder } from 'util';
import puzzles from '../data/lateral-puzzles.json';
import { hostPrompt } from './hostPrompt';

beforeAll(() => { global.TextEncoder = TextEncoder; });

test.each(puzzles)('$title keeps the opening intact and host details independently readable', puzzle => {
  const [opening, payload] = hostPrompt(puzzle).split('\nPrivate host data\n');
  expect(opening).toContain('\n\n' + puzzle.title + '\n\n' + puzzle.statement + '\n\n');
  const fields = Object.fromEntries(payload.split('\n').map(line => {
    const [key, encoded] = line.split(' ');
    return [key, Buffer.from(encoded, 'base64').toString('utf8')];
  }));
  expect(fields.A).toBe(puzzle.answer);
  expect(fields.S).toBe(puzzle.solve);
  expect(puzzle.hints.length).toBeGreaterThanOrEqual(3);
  puzzle.hints.forEach((hint, i) => expect(fields['H' + (i + 1)]).toBe(hint));
  puzzle.facts.forEach((fact, i) => expect(fields['F' + (i + 1)]).toBe(fact));
  for (const secret of Object.values(fields)) expect(opening).not.toContain(secret);
});
