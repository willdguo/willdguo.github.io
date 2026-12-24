import { FiSearch, FiShuffle, FiX } from 'react-icons/fi';

export const collections = { math: 'Mathematical Puzzles', lateral: 'Lateral Thinking Puzzles' };
export const levels = { '': 'All difficulties', easy: 'Easy', medium: 'Medium', hard: 'Hard' };

export function Search({ query, change, input }) {
  return (
    <div className="puzzle-search" role="search" aria-label="Find puzzles">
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

export function Sidebar({ active, switchTo, results, difficulty, changeDifficulty,
  unsolved, toggleUnsolved, solvedCount, total, surprise }) {
  return (
    <aside className="puzzle-sidebar">
      <h2>Collection</h2>
      <div role="group" aria-label="Puzzle collection" className="collections">
        {Object.entries(collections).map(([key, name]) => (
          <button type="button" key={key} aria-pressed={active === key} onClick={() => switchTo(key)}>
            <span>{name}</span> <span className="puzzle-total">{results[key].length}</span>
          </button>
        ))}
      </div>
      <h2>Difficulty</h2>
      <div className="levels" role="group" aria-label="Difficulty">
        {Object.entries(levels).map(([key, label]) => (
          <button type="button" key={key} aria-pressed={key === difficulty} onClick={() => changeDifficulty(key)}>
            {label}
          </button>
        ))}
      </div>
      <div className="puzzle-progress">
        <span className="progress-count" aria-live="polite">{solvedCount} of {total} solved</span>
        <progress value={solvedCount} max={total} aria-label="Solved in this collection" />
        <label><input type="checkbox" checked={unsolved} onChange={toggleUnsolved} /> Unsolved only</label>
      </div>
      <button type="button" className="random-puzzle" onClick={surprise} disabled={!results[active].length}>
        <FiShuffle aria-hidden="true" /> Random puzzle
      </button>
    </aside>
  );
}
