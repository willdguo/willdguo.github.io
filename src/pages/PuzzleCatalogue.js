import { useId, useRef } from 'react';
import { FiCheckCircle, FiChevronDown, FiChevronRight, FiCircle, FiList, FiX } from 'react-icons/fi';
import './PuzzleCatalogue.css';

function PuzzleChoices({ puzzles, puzzle, solved, choose, previews }) {
  return (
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
                {previews && <span className="catalogue-preview">{item.statement}</span>}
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
  );
}

export default function PuzzleCatalogue({ puzzles, puzzle, choose, solved, design, placement }) {
  const drawer = useRef(null);
  const heading = useId();
  const below = design === 'k1' || design === 'k2';
  if (placement !== (below ? 'after' : 'before')) return null;

  const choices = <PuzzleChoices puzzles={puzzles} puzzle={puzzle} solved={solved}
    previews={design === 'k2'} choose={id => {
      drawer.current?.close();
      choose(id);
    }} />;
  const count = puzzles.filter(item => solved.has(item.id)).length;
  const progress = <span className="catalogue-progress">{count}/{puzzles.length} solved</span>;

  if (design === 'k1') {
    return (
      <details className="puzzle-catalogue catalogue-expand" onToggle={event => {
        if (event.currentTarget.open) event.currentTarget.scrollIntoView({ block: 'nearest' });
      }}>
        <summary>
          <FiList aria-hidden="true" /> See other puzzles {progress} <FiChevronDown aria-hidden="true" />
        </summary>
        {choices}
      </details>
    );
  }

  if (design === 'k4') {
    return (
      <div className="puzzle-catalogue catalogue-drawer">
        <button type="button" className="catalogue-open" aria-haspopup="dialog"
          onClick={() => drawer.current.showModal()}>
          <FiList aria-hidden="true" /> Browse puzzles {progress} <FiChevronRight aria-hidden="true" />
        </button>
        <dialog ref={drawer} aria-labelledby={heading} onClick={event => {
          if (event.target === event.currentTarget) drawer.current.close();
        }}>
          <div className="catalogue-panel">
            <div className="catalogue-heading">
              <h2 id={heading}>Puzzle catalogue</h2>
              {progress}
              <button type="button" className="catalogue-close" aria-label="Close catalogue"
                onClick={() => drawer.current.close()}><FiX aria-hidden="true" /></button>
            </div>
            {choices}
          </div>
        </dialog>
      </div>
    );
  }

  return (
    <section className={'puzzle-catalogue ' + (below ? 'catalogue-below' : 'catalogue-grid')}>
      <div className="catalogue-heading">
        <h2>{below ? 'Puzzle catalogue' : 'Choose a puzzle'}</h2>
        {progress}
      </div>
      {choices}
    </section>
  );
}
