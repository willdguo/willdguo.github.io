import { useState } from 'react';
import { FiChevronDown, FiSearch } from 'react-icons/fi';
import Title from '../components/Title';
import puzzles from '../data/puzzles.json';
import './Puzzles.css';

const categories = [...new Set(puzzles.map(puzzle => puzzle.category))];
const difficulties = ['easy', 'medium', 'hard'];

function Puzzle({ puzzle, number }) {
  return (
    <li className="puzzle" id={'puzzle-' + puzzle.id}>
      <div className="puzzle-label">
        <h2>
          <a className="index-link" href={'#puzzle-' + puzzle.id} aria-label={'Link to ' + puzzle.title}>
            [{String(number).padStart(2, '0')}]
          </a>
          {puzzle.title}
        </h2>
        <span className="meta">{puzzle.category} · {puzzle.difficulty}</span>
      </div>
      <div className="puzzle-body">
        <p>{puzzle.statement}</p>
        {puzzle.hint && <details><summary>Hint <FiChevronDown /></summary><p>{puzzle.hint}</p></details>}
        <details>
          <summary>Answer <FiChevronDown aria-hidden="true" /></summary>
          <p>{puzzle.answer}</p>
        </details>
      </div>
    </li>
  );
}

function AddPuzzle({ onAdd }) {
  const [message, setMessage] = useState('');
  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    for (const key of Object.keys(fields)) fields[key] = fields[key].trim();
    if (!fields.title || !fields.statement || !fields.answer) {
      setMessage('Enter a title, problem and answer.');
      return;
    }
    onAdd(fields);
    form.reset();
    setMessage('Added to this page until you leave or reload it.');
  }
  return (
    <details className="add-puzzle">
      <summary>Add a puzzle <FiChevronDown aria-hidden="true" /></summary>
      <p className="meta">Try out a puzzle here. It stays on this page until you leave or reload it.</p>
      <form onSubmit={submit}>
        <label>Title<input name="title" required /></label>
        <label>Category<select name="category">{categories.map(c => <option key={c}>{c}</option>)}</select></label>
        <label>Difficulty<select name="difficulty">{difficulties.map(d => <option key={d}>{d}</option>)}</select></label>
        <label>Problem<textarea rows="3" name="statement" required /></label>
        <label>Hint (optional)<input name="hint" /></label>
        <label>Answer<textarea rows="3" name="answer" required /></label>
        <button type="submit">Add puzzle</button>
        <span role="status" className="meta">{message}</span>
      </form>
    </details>
  );
}

export default function Puzzles() {
  const [list, setList] = useState(puzzles);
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
        {matches.map(puzzle => <Puzzle key={puzzle.id} puzzle={puzzle} number={list.indexOf(puzzle) + 1} />)}
      </ul>
      {!matches.length && <p>No puzzles match those filters.</p>}
      <AddPuzzle onAdd={fields => {
        setList(old => [...old, { ...fields, id: 'local-' + old.length }]);
        reset();
      }} />
    </>
  );
}
