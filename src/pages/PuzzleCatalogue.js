import { FiCheckCircle, FiCircle } from 'react-icons/fi';
import './PuzzleCatalogue.css';

export default function PuzzleCatalogue({ listRef, puzzles, puzzle, solved, choose }) {
  const count = puzzles.filter(item => solved.has(item.id)).length;
  return (
    <section ref={listRef} className="puzzle-catalogue" aria-labelledby="catalogue-heading">
      <div className="catalogue-heading">
        <h2 id="catalogue-heading">Puzzle catalogue</h2>
        <span className="catalogue-progress">{count}/{puzzles.length} solved</span>
      </div>
      <ul className="catalogue-list" aria-label="Choose a puzzle">
        {puzzles.map(item => {
          const done = solved.has(item.id);
          const Status = done ? FiCheckCircle : FiCircle;
          return (
            <li key={item.id}>
              <button type="button" data-puzzle-id={item.id} onClick={() => choose(item.id)}
                aria-current={item.id === puzzle.id ? 'true' : undefined}
                aria-label={item.title + ', ' + item.difficulty + (done ? ', solved' : ', unsolved')}>
                <span className="catalogue-number">{String(item.number).padStart(2, '0')}</span>
                <span className="catalogue-title">
                  {item.title}
                  <span className="catalogue-preview">{item.statement}</span>
                </span>
                <span className="catalogue-level">{item.difficulty}</span>
                <span className={'catalogue-status' + (done ? ' done' : '')} title={done ? 'Solved' : 'Unsolved'}>
                  <Status aria-hidden="true" />
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
