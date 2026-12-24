import math from '../data/puzzles.json';
import lateral from '../data/lateral-puzzles.json';
import './ProgressWheel.css';

const difficulties = ['easy', 'medium', 'hard'];
const groups = { math, lateral };
const all = [...math, ...lateral];
const names = { easy: 'Easy', medium: 'Medium', hard: 'Hard', math: 'Math', lateral: 'Lateral' };
const byDifficulty = (items, level) => items.filter(puzzle => puzzle.difficulty === level);
const count = (items, solved) => items.filter(puzzle => solved.has(puzzle.id)).length;

// All distances along an arc are fractions of a complete circle.
function Arc({ radius, width, start, span, kind, fraction }) {
  const circle = {
    cx: 90, cy: 90, r: radius, fill: 'none', stroke: 'currentColor', strokeWidth: width,
    strokeLinecap: 'round', pathLength: 1,
    transform: 'rotate(' + (start * 360 - 90) + ' 90 90)',
  };
  return (
    <g className={kind}>
      <circle {...circle} strokeDasharray={span + ' 1'} opacity=".24" />
      {fraction > 0 && <circle {...circle} strokeDasharray={span * fraction + ' 1'} />}
    </g>
  );
}

function Band({ parts, solved, radius, width, gap }) {
  const total = parts.reduce((sum, part) => sum + part.items.length, 0);
  let offset = -.39;
  return parts.map(({ kind, items }, i) => {
    const span = .78 * items.length / total;
    const from = offset;
    offset += span;
    if (!items.length) return null;
    return <Arc key={i} kind={kind} radius={radius} width={width}
      start={from + gap / 2} span={span - gap} fraction={count(items, solved) / items.length} />;
  });
}

const levels = difficulties.map(kind => ({ kind, items: byDifficulty(all, kind) }));
const sets = Object.entries(groups).map(([kind, items]) => ({ kind, items }));

export function ProgressWheel({ solved }) {
  const total = count(all, solved);
  return (
    <section className="progress-wheel" aria-label="Overall puzzle progress">
      <span className="sr-only" role="status">{total} of {all.length} puzzles solved overall</span>
      <div className="wheel-chart" aria-hidden="true">
        <svg viewBox="0 0 180 180">
          <Band parts={levels} solved={solved} radius={78} width={13} gap={.04} />
          <Band parts={sets} solved={solved} radius={63} width={5} gap={.025} />
        </svg>
        <div className="wheel-center">
          <div><b>{total}</b><span> / {all.length}</span></div>
          <span>Solved</span>
        </div>
        <span className="wheel-remaining">{all.length - total} left</span>
      </div>
      <div className="wheel-key">
        {[levels, sets].map(parts => (
          <div key={parts[0].kind}>
            {parts.map(({ kind, items }) => (
              <div className="wheel-stat" key={kind}>
                <span><span className={'key ' + kind} />{names[kind]}</span>
                <span>{count(items, solved)}/{items.length}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
