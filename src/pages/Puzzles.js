import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FiCheckCircle, FiChevronDown, FiCircle } from 'react-icons/fi';
import Title from '../components/Title';
import SiteLink from '../components/SiteLink';
import puzzles from '../data/puzzles.json';
import lateralPuzzles from '../data/lateral-puzzles.json';
import { collections, levels, Search, Sidebar } from './PuzzleFilters';
import { CopyPrompt, Hints, HowToPlay } from './LateralGame';
import { WheelPicker, wheelOptions } from './ProgressWheel';
import PuzzleText from './PuzzleText';
import './Puzzles.css';

const numberItems = list => list.map((puzzle, index) => ({ ...puzzle, number: index + 1 }));
const lateral = numberItems(lateralPuzzles);

function orderPuzzles() {
  const byId = new Map(puzzles.map(puzzle => [puzzle.id, puzzle]));
  const first = [15, 21, 13, 11];
  const last = 14;
  const middle = puzzles.filter(p => !first.includes(p.id) && p.id !== last);

  for (let i = middle.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [middle[i], middle[j]] = [middle[j], middle[i]];
  }
  // Keep the two parts in sequence without fixing their position in the shuffle.
  const part1 = middle.findIndex(p => p.id === 29);
  const part2 = middle.findIndex(p => p.id === 30);
  if (part2 >= 0 && part1 > part2) [middle[part1], middle[part2]] = [middle[part2], middle[part1]];
  return numberItems([...first.map(id => byId.get(id)), ...middle, byId.get(last)].filter(Boolean));
}

const storageKey = 'willdguo.puzzles.solved';

function readSolved() {
  try {
    return new Set(JSON.parse(localStorage.getItem(storageKey) || '[]'));
  } catch {
    return new Set();
  }
}

function PuzzleRow({ puzzle, solved, onSolve, targeted }) {
  const { id, title, difficulty, category, number, hints } = puzzle;
  const [reveal, setReveal] = useState(false);
  return (
    <tr className={targeted ? 'puzzle selected-puzzle' : 'puzzle'} id={'puzzle-' + id} tabIndex={-1}>
      <th scope="row">
        <div className="puzzle-label">
          <a className="index-link" href={'#puzzle-' + id} aria-label={'Link to ' + title}>
            [{String(number).padStart(2, '0')}]
          </a>
          {title}
        </div>
        <span className="meta">{!hints && category + ' · '}{levels[difficulty]}</span>
      </th>
      <td>
        <div className="puzzle-body">
          <PuzzleText text={puzzle.statement} />
          <div className="puzzle-actions">
            {hints && <CopyPrompt puzzle={puzzle} />}
            {hints && <Hints hints={hints} />}
            <button type="button" className="solution" aria-expanded={reveal} aria-controls={'answer-' + id}
              onClick={() => setReveal(!reveal)}>Answer <FiChevronDown aria-hidden="true" /></button>
            <button type="button" className="solve-toggle" aria-pressed={solved}
              aria-label={'Solved ' + title} onClick={onSolve}>
              {solved ? <FiCheckCircle aria-hidden="true" /> : <FiCircle aria-hidden="true" />}
              {solved ? 'Solved' : 'Mark solved'}
            </button>
          </div>
          <div className="answer" id={'answer-' + id} hidden={!reveal}>
            {reveal && <PuzzleText text={puzzle.answer} />}
            {reveal && puzzle.source && <p><SiteLink href={puzzle.source.href}>{puzzle.source.label}</SiteLink></p>}
          </div>
        </div>
      </td>
    </tr>
  );
}

export default function Puzzles() {
  const [math] = useState(orderPuzzles);
  const [query, setQuery] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [unsolved, setUnsolved] = useState(false);
  const [solved, setSolved] = useState(readSolved);
  const input = useRef(null);
  const { pathname, hash, search } = useLocation();
  const navigate = useNavigate();
  const section = hash.startsWith('#puzzle-')
    ? (lateral.some(p => hash === '#puzzle-' + p.id) ? 'lateral' : 'math')
    : hash.slice(1);
  const active = Object.hasOwn(collections, section) ? section
    : new URLSearchParams(search).get('set') === 'lateral' ? 'lateral' : 'math';
  const requested = new URLSearchParams(search).get('compare');
  const wheel = Object.hasOwn(wheelOptions, requested) ? requested : 'w1';
  const comparing = process.env.NODE_ENV === 'development' || Object.hasOwn(wheelOptions, requested);
  const term = query.trim().toLowerCase();
  const matches = puzzle => (!difficulty || puzzle.difficulty === difficulty) &&
    (!unsolved || !solved.has(puzzle.id)) &&
    (puzzle.title + ' ' + puzzle.statement).toLowerCase().includes(term);
  const results = { math: math.filter(matches), lateral: lateral.filter(matches) };
  const shown = results[active];
  const filtered = !!(query || difficulty || unsolved);

  function switchTo(group) {
    const params = new URLSearchParams(search);
    if (group === 'lateral') params.set('set', group);
    else params.delete('set');
    navigate({ pathname, search: params.toString() }, { replace: true });
    if (input.current.getBoundingClientRect().top < 0) {
      input.current.closest('.puzzle-browser').scrollIntoView();
    }
  }

  function clearFilters() {
    setQuery('');
    setDifficulty('');
    setUnsolved(false);
  }

  useEffect(() => {
    if (hash.startsWith('#puzzle-') && !document.getElementById(hash.slice(1))) {
      clearFilters();
      const frame = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
      return () => cancelAnimationFrame(frame);
    }
  }, [hash]);

  function toggleSolved(id) {
    const next = new Set(solved);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSolved(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify([...next]));
    } catch {
      // Progress still works for this visit if browser storage is disabled.
    }
  }

  function surprise() {
    if (!shown.length) return;
    const other = shown.filter(p => hash !== '#puzzle-' + p.id);
    const pool = other.length ? other : shown;
    const id = 'puzzle-' + pool[Math.floor(Math.random() * pool.length)].id;
    const row = document.getElementById(id);
    row.focus({ preventScroll: true });
    if (hash === '#' + id) row.scrollIntoView();
    else navigate({ pathname, search, hash: '#' + id }, { replace: true });
  }

  return (
    <>
      <Title>Puzzles</Title>
      <p className="puzzle-intro">I love puzzles, ranging from ones that highlight some underlying mathematical concept to ones which are comically pointless. Below are some of my favorites I've encountered throughout the years:</p>
      <div className="puzzle-browser">
        {comparing && <WheelPicker selected={wheel} />}
        <Sidebar active={active} switchTo={switchTo} results={results}
          difficulty={difficulty} changeDifficulty={setDifficulty} unsolved={unsolved}
          toggleUnsolved={() => setUnsolved(!unsolved)} surprise={surprise}
          wheel={wheel} solved={solved} />
        <div className="puzzle-results">
          <Search query={query} change={setQuery} input={input} />
          <div className="puzzle-count">
            <span className={filtered ? 'meta' : 'sr-only'} role="status">
              {shown.length} {shown.length === 1 ? 'puzzle' : 'puzzles'}{filtered && ' found'}
            </span>
            {filtered && <button type="button" onClick={() => { clearFilters(); input.current.focus(); }}>Clear filters</button>}
          </div>
          <section id={active} aria-label={collections[active]}>
            {active === 'lateral' && <HowToPlay />}
            {shown.length ? (
              <table className="puzzle-list" aria-label={collections[active]}>
                <tbody>
                  {shown.map(puzzle => <PuzzleRow key={puzzle.id} puzzle={puzzle}
                    targeted={hash === '#puzzle-' + puzzle.id}
                    solved={solved.has(puzzle.id)} onSolve={() => toggleSolved(puzzle.id)} />)}
                </tbody>
              </table>
            ) : <p className="no-puzzles">No matching {active === 'math' ? 'mathematical' : 'lateral thinking'} puzzles.</p>}
          </section>
        </div>
      </div>
    </>
  );
}
