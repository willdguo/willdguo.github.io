import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FiArrowDown, FiArrowUp, FiChevronDown } from 'react-icons/fi';
import Title from '../components/Title';
import SiteLink from '../components/SiteLink';
import puzzles from '../data/puzzles.json';
import lateralPuzzles from '../data/lateral-puzzles.json';
import { collections, layouts, levels, Collections, Difficulty, LayoutPicker, Search } from './PuzzleFilters';
import PuzzleText from './PuzzleText';
import './Puzzles.css';

const numberItems = list => list.map((puzzle, index) => ({ ...puzzle, number: index + 1 }));
const lateral = numberItems(lateralPuzzles);

function orderPuzzles() {
  const byId = new Map(puzzles.map(puzzle => [puzzle.id, puzzle]));
  const first = [15, 21, 11];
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

function Question({ puzzle }) {
  return (
    <div className="puzzle-body">
      <PuzzleText text={puzzle.statement} />
      <details className="solution">
        <summary>Answer <FiChevronDown aria-hidden="true" /></summary>
        <div className="answer">
          <PuzzleText text={puzzle.answer} />
          {puzzle.source && <p><SiteLink href={puzzle.source.href}>{puzzle.source.label}</SiteLink></p>}
        </div>
      </details>
    </div>
  );
}

function PuzzleRow({ puzzle, compact, linked }) {
  const { title, number, id, category, difficulty } = puzzle;
  const permalink = (
    <a className="index-link" href={'#puzzle-' + id} aria-label={'Link to ' + title}>
      [{String(number).padStart(2, '0')}]
    </a>
  );
  const meta = <span className="meta">{category !== 'Lateral Puzzles' && category + ' · '}{levels[difficulty]}</span>;
  return (
    <tr className="puzzle" id={'puzzle-' + id}>
      {compact ? <>
        <th scope="row">{permalink}</th>
        <td>
          <details className="index-entry" open={linked || undefined}>
            <summary>
              <span>{title}{meta}</span>
              <FiChevronDown aria-hidden="true" />
            </summary>
            <Question puzzle={puzzle} />
          </details>
        </td>
      </> : <>
        <th scope="row">
          <div className="puzzle-label">{permalink}{title}</div>
          {meta}
        </th>
        <td><Question puzzle={puzzle} /></td>
      </>}
    </tr>
  );
}

function PuzzleTable({ group, items, layout, hash }) {
  const compact = layout === 'p3';
  const heading = collections[group];
  return (
    <section className="puzzle-section" id={group} aria-label={heading}>
      {(compact || layout === 'p2') && (
        <h2>{heading} <span className="puzzle-total">{items.length}</span></h2>
      )}
      {items.length ? (
        <table className="puzzle-list" aria-label={heading}>
          <tbody>
            {items.map(puzzle => (
              <PuzzleRow key={puzzle.id} puzzle={puzzle} compact={compact}
                linked={hash === '#puzzle-' + puzzle.id} />
            ))}
          </tbody>
        </table>
      ) : (
        <p className="no-puzzles">No matching {group === 'math' ? 'mathematical' : 'lateral thinking'} puzzles.</p>
      )}
    </section>
  );
}

export default function Puzzles() {
  const [math] = useState(orderPuzzles);
  const [query, setQuery] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const input = useRef(null);
  const { pathname, hash, search } = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(search);
  const requested = params.get('compare');
  const layout = Object.hasOwn(layouts, requested) ? requested : 'p1';
  const compare = process.env.NODE_ENV === 'development' || Object.hasOwn(layouts, requested);
  const single = layout === 'p1' || layout === 'p4';
  const section = hash.startsWith('#puzzle-')
    ? (lateral.some(p => hash === '#puzzle-' + p.id) ? 'lateral' : 'math')
    : hash.slice(1);
  const active = Object.hasOwn(collections, section) ? section
    : params.get('set') === 'lateral' ? 'lateral' : 'math';

  function update(nextLayout, group) {
    if (compare) params.set('compare', nextLayout);
    if (group === 'lateral') params.set('set', group);
    else params.delete('set');
    navigate({ pathname, search: params.toString() }, { replace: true });
    if (input.current.getBoundingClientRect().top < 60) {
      input.current.closest('.puzzle-browser').scrollIntoView();
    }
  }

  const term = query.trim().toLowerCase();
  const matches = puzzle => (!difficulty || puzzle.difficulty === difficulty) &&
    (puzzle.title + ' ' + puzzle.statement).toLowerCase().includes(term);
  const results = { math: math.filter(matches), lateral: lateral.filter(matches) };
  const shown = single ? results[active].length : results.math.length + results.lateral.length;
  const filtered = !!(query || difficulty);

  useEffect(() => {
    if (hash.startsWith('#puzzle-') && !document.getElementById(hash.slice(1))) {
      setQuery('');
      setDifficulty('');
      const frame = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
      return () => cancelAnimationFrame(frame);
    }
  }, [hash]);

  function reset() {
    setQuery('');
    setDifficulty('');
    input.current.focus();
  }

  const switches = <Collections active={active} change={key => update(layout, key)} results={results} />;
  const difficultyFilter = <Difficulty value={difficulty} change={setDifficulty} layout={layout} />;

  return (
    <>
      {compare && <LayoutPicker layout={layout} choose={key => update(key, active)} />}
      <Title>Puzzles</Title>
      <p className="puzzle-intro">I love puzzles, ranging from ones that highlight some underlying mathematical concept to ones which are comically pointless. Below are some of my favorites I've encountered throughout the years:</p>
      <div className="puzzle-browser" data-layout={layout}>
        {layout === 'p4' && (
          <aside className="puzzle-sidebar">
            <h2>Collection</h2>
            {switches}
            <h2>Difficulty</h2>
            {difficultyFilter}
          </aside>
        )}
        <div className="puzzle-results">
          {layout === 'p1' && switches}
          <div className="puzzle-filters" role="search" aria-label="Find puzzles" id="filters">
            <Search query={query} change={setQuery} input={input} />
            {layout !== 'p4' && difficultyFilter}
          </div>
          <div className="puzzle-count">
            <span className={filtered ? 'meta' : 'sr-only'} role="status">
              {shown} {shown === 1 ? 'puzzle' : 'puzzles'}{filtered && ' found'}
            </span>
            {filtered && <button type="button" onClick={reset}>Clear filters</button>}
            {!single && results.lateral.length > 0 && <a className="jump-lateral" href="#lateral"><FiArrowDown aria-hidden="true" /> Lateral thinking</a>}
          </div>
          <div className="puzzle-tables">
            {Object.keys(collections).filter(key => !single || key === active).map(key => (
              <PuzzleTable key={key} group={key} items={results[key]} layout={layout} hash={hash} />
            ))}
          </div>
          {layout === 'p2' && shown > 0 && (
            <a className="jump-search" href="#filters"><FiArrowUp aria-hidden="true" /> Back to filters</a>
          )}
        </div>
      </div>
    </>
  );
}
