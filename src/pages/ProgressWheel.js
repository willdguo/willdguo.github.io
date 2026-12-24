import { useLocation, useNavigate } from 'react-router-dom';
import math from '../data/puzzles.json';
import lateral from '../data/lateral-puzzles.json';
import './ProgressWheel.css';

export const wheelOptions = { w1: 'Rings', w2: 'Ticks', w3: 'Orbit', w4: 'Gauge' };

const difficulties = ['easy', 'medium', 'hard'];
const groups = { math, lateral };
const all = [...math, ...lateral];
const names = { easy: 'Easy', medium: 'Medium', hard: 'Hard', math: 'Math', lateral: 'Lateral' };
const byDifficulty = (items, level) => items.filter(puzzle => puzzle.difficulty === level);
const count = (items, solved) => items.filter(puzzle => solved.has(puzzle.id)).length;

export function WheelPicker({ selected }) {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();

  function choose(key) {
    const params = new URLSearchParams(search);
    params.set('compare', key);
    navigate({ pathname, search: params.toString(), hash }, { replace: true });
  }

  return (
    <div className="wheel-picker" role="radiogroup" aria-label="Compare progress wheels">
      {Object.entries(wheelOptions).map(([key, name]) => (
        <label key={key}>
          <input type="radio" name="wheel" checked={key === selected} onChange={() => choose(key)} />
          {key.toUpperCase()} <span>{name}</span>
        </label>
      ))}
    </div>
  );
}

// All distances along an arc are fractions of a complete circle.
function Arc({ radius, width, start, span, kind, fraction, round = false }) {
  const circle = {
    cx: 90, cy: 90, r: radius, fill: 'none', stroke: 'currentColor', strokeWidth: width,
    strokeLinecap: round ? 'round' : 'butt', pathLength: 1,
    transform: 'rotate(' + (start * 360 - 90) + ' 90 90)',
  };
  return (
    <g className={kind}>
      <circle {...circle} strokeDasharray={span + ' 1'} opacity=".24" />
      {fraction > 0 && <circle {...circle} strokeDasharray={span * fraction + ' 1'} />}
    </g>
  );
}

function Band({ parts, solved, radius, width, start = 0, length = 1, gap = .012, round }) {
  const total = parts.reduce((sum, part) => sum + part.items.length, 0);
  let offset = start;
  return parts.map(({ kind, items }, i) => {
    const span = length * items.length / total;
    const from = offset;
    offset += span;
    if (!items.length) return null;
    return <Arc key={i} kind={kind} radius={radius} width={width} round={round}
      start={from + gap / 2} span={span - gap} fraction={count(items, solved) / items.length} />;
  });
}

function Wheel({ design, solved, levels, sets }) {
  const total = count(all, solved);
  const gauge = design === 'w4';
  return (
    <div className="wheel-chart" aria-hidden="true">
      <svg viewBox="0 0 180 180">
        {design === 'w1' && <>
          <Band parts={levels} solved={solved} radius={80} width={10} gap={.034} round />
          <Band parts={sets} solved={solved} radius={66} width={6} gap={.027} round />
        </>}
        {design === 'w2' && <>
          <Band parts={sets.flatMap(({ items }) => difficulties.flatMap(kind =>
            byDifficulty(items, kind).map(item => ({ kind, items: [item] }))))}
            solved={solved} radius={75} width={19} gap={.006} />
          <Band parts={sets} solved={solved} radius={59} width={5} gap={.012} />
        </>}
        {design === 'w3' && levels.map(({ kind, items }, index) => (
          <Band key={kind} parts={sets.map(set => ({ kind, items: byDifficulty(set.items, kind) }))}
            solved={solved} radius={81 - 12 * index} width={8} gap={.014} />
        ))}
        {gauge && <>
          <Band parts={levels} solved={solved} radius={78} width={13} start={-.39} length={.78} gap={.04} round />
          <Band parts={sets} solved={solved} radius={63} width={5} start={-.39} length={.78} gap={.025} round />
        </>}
      </svg>
      <div className="wheel-center">
        <div><b>{total}</b><span> / {all.length}</span></div>
        <span>Solved</span>
      </div>
      {gauge && <span className="wheel-remaining">{all.length - total} left</span>}
    </div>
  );
}

export function ProgressWheel({ design, solved }) {
  const levels = difficulties.map(kind => ({ kind, items: byDifficulty(all, kind) }));
  const sets = Object.entries(groups).map(([kind, items]) => ({ kind, items }));
  const matrix = design === 'w3';
  return (
    <section className="progress-wheel" data-wheel={design} aria-label="Overall puzzle progress">
      <span className="sr-only" role="status">{count(all, solved)} of {all.length} puzzles solved overall</span>
      <Wheel design={design} solved={solved} levels={levels} sets={sets} />
      {matrix ? (
        <table className="wheel-matrix" aria-label="Solved by difficulty and collection">
          <thead><tr><th scope="col">Solved</th><th scope="col">Math</th><th scope="col">Lateral</th></tr></thead>
          <tbody>
            {[...levels, { kind: 'total', items: all }].map(({ kind }) => (
              <tr key={kind}>
                <th scope="row"><span className={'key ' + kind} />{names[kind] || 'Total'}</th>
                {sets.map(set => {
                  const items = kind === 'total' ? set.items : byDifficulty(set.items, kind);
                  return <td key={set.kind}>{count(items, solved)}/{items.length}</td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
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
      )}
    </section>
  );
}
