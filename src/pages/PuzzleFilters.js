import { FiChevronDown, FiSearch, FiSliders, FiX } from 'react-icons/fi';

export const layouts = { p1: 'Tabs', p2: 'Stacked', p3: 'Index', p4: 'Sidebar' };
export const collections = { math: 'Mathematical Puzzles', lateral: 'Lateral Thinking Puzzles' };
export const levels = { '': 'All difficulties', easy: 'Easy', medium: 'Medium', hard: 'Hard' };

export function LayoutPicker({ layout, choose }) {
  return (
    <div className="puzzle-picker" role="radiogroup" aria-label="Compare puzzle layouts">
      {Object.entries(layouts).map(([key, name]) => (
        <label key={key}>
          <input type="radio" name="puzzle-layout" checked={layout === key} onChange={() => choose(key)} />
          {key.toUpperCase()} <span>{name}</span>
        </label>
      ))}
    </div>
  );
}

export function Search({ query, change, input }) {
  return (
    <div className="puzzle-search">
      <FiSearch aria-hidden="true" />
      <input type="search" ref={input} value={query} onChange={e => change(e.target.value)}
        placeholder="Search puzzles" aria-label="Search puzzles" />
      {query && (
        <button type="button" aria-label="Clear search" onClick={() => {
          change('');
          input.current.focus();
        }}><FiX aria-hidden="true" /></button>
      )}
    </div>
  );
}

export function Difficulty({ value, change, layout }) {
  if (layout === 'p2' || layout === 'p4') {
    return (
      <div className="levels" role="group" aria-label="Difficulty">
        {Object.entries(levels).map(([key, label]) => (
          <button type="button" key={key} aria-pressed={key === value} onClick={() => change(key)}>
            {!key && layout === 'p2' ? 'All' : label}
          </button>
        ))}
      </div>
    );
  }
  return (
    <label className="puzzle-difficulty">
      <FiSliders aria-hidden="true" />
      <select aria-label="Difficulty" value={value} onChange={e => change(e.target.value)}>
        {Object.entries(levels).map(([key, label]) => (
          <option key={key} value={key}>{label}</option>
        ))}
      </select>
      <FiChevronDown aria-hidden="true" />
    </label>
  );
}

export function Collections({ active, change, results }) {
  return (
    <div role="group" aria-label="Puzzle collection" className="collections">
      {Object.entries(collections).map(([key, name]) => (
        <button type="button" key={key} aria-pressed={active === key} onClick={() => change(key)}>
          <span>{name}</span> <span className="puzzle-total">{results[key].length}</span>
        </button>
      ))}
    </div>
  );
}
