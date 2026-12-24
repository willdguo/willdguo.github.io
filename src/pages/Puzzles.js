import { useState } from 'react';
import { FiChevronDown, FiSearch } from 'react-icons/fi';
import Title from '../components/Title';
import SiteLink from '../components/SiteLink';
import puzzles from '../data/puzzles.json';
// import lateralPuzzles from '../data/lateral-puzzles.json';
import PuzzleText from './PuzzleText';
import './Puzzles.css';

const collection = [
  ...puzzles,
  // ...lateralPuzzles,
];
const categories = [...new Set(collection.map(puzzle => puzzle.category))].sort();
const difficulties = ['easy', 'medium', 'hard'];

function orderPuzzles() {
  const byId = new Map(collection.map(puzzle => [puzzle.id, puzzle]));
  const first = [15, 21, 11];
  const last = 14;
  const middle = collection.filter(p => !first.includes(p.id) && p.id !== last);

  for (let i = middle.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [middle[i], middle[j]] = [middle[j], middle[i]];
  }
  // Keep the two parts in sequence without fixing their position in the shuffle.
  const part1 = middle.findIndex(p => p.id === 29);
  const part2 = middle.findIndex(p => p.id === 30);
  if (part1 > part2) [middle[part1], middle[part2]] = [middle[part2], middle[part1]];

  return [...first.map(id => byId.get(id)), ...middle, byId.get(last)]
    .map((puzzle, index) => ({ ...puzzle, number: index + 1 }));
}

function Puzzle({ puzzle }) {
  return (
    <li className="puzzle" id={'puzzle-' + puzzle.id}>
      <div className="puzzle-label">
        <h2>
          <a className="index-link" href={'#puzzle-' + puzzle.id} aria-label={'Link to ' + puzzle.title}>
            [{String(puzzle.number).padStart(2, '0')}]
          </a>
          {puzzle.title}
        </h2>
        <span className="meta">{puzzle.category} · {puzzle.difficulty}</span>
      </div>
      <div className="puzzle-body">
        <PuzzleText text={puzzle.statement} />
        <details>
          <summary>Answer <FiChevronDown aria-hidden="true" /></summary>
          <div className="answer">
            <PuzzleText text={puzzle.answer} />
            {puzzle.source && <p><SiteLink href={puzzle.source.href}>{puzzle.source.label}</SiteLink></p>}
          </div>
        </details>
      </div>
    </li>
  );
}

export default function Puzzles() {
  const [list] = useState(orderPuzzles);
  const [query, setQuery] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [category, setCategory] = useState('');
  const term = query.trim().toLowerCase();
  const matches = list.filter(puzzle =>
    (!difficulty || puzzle.difficulty === difficulty) &&
    (!category || puzzle.category === category) &&
    (puzzle.title + ' ' + puzzle.statement).toLowerCase().includes(term)
  );

  function reset() {
    setQuery('');
    setDifficulty('');
    setCategory('');
  }

  return (
    <>
      <Title>Puzzles</Title>
      <p className="puzzle-intro">I love puzzles, ranging from ones that highlight some underlying mathematical concept to ones which are comically pointless. Below are some of my favorites I've encountered throughout the years:</p>
      <div className="puzzle-filters" role="search" aria-label="Find puzzles">
        <label className="search-puzzles">
          <FiSearch aria-hidden="true" />
          <input type="search" value={query} onChange={e => setQuery(e.target.value)}
            placeholder="Search puzzles" aria-label="Search puzzles" />
        </label>
        <select aria-label="Category" value={category} onChange={e => setCategory(e.target.value)}>
          <option value="">All categories</option>
          {categories.map(c => <option key={c}>{c}</option>)}
        </select>
        <select aria-label="Difficulty" value={difficulty} onChange={e => setDifficulty(e.target.value)}>
          <option value="">All difficulties</option>
          {difficulties.map(d => <option key={d} value={d}>{d[0].toUpperCase() + d.slice(1)}</option>)}
        </select>
      </div>
      <div className="puzzle-count">
        <span className="meta" role="status">{matches.length === list.length
          ? list.length + ' puzzles' : matches.length + ' of ' + list.length + ' puzzles'}</span>
        {(query || category || difficulty) && <button type="button" onClick={reset}>Clear filters</button>}
      </div>
      <ul className="puzzle-list">
        {matches.map(puzzle => <Puzzle key={puzzle.id} puzzle={puzzle} />)}
      </ul>
      {!matches.length && <p>No puzzles match those filters.</p>}
    </>
  );
}
