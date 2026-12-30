import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FiCrosshair } from 'react-icons/fi';
import './PuzzleEgg.css';

const variants = ['x2', 'y1', 'y2', 'y3', 'y4'];

export function selectedEgg(search) {
  const value = new URLSearchParams(search).get('egg');
  return variants.includes(value) ? value : variants[0];
}

export function EggPicker({ egg }) {
  const { search, hash } = useLocation();
  const navigate = useNavigate();
  if (process.env.NODE_ENV !== 'development' && !new URLSearchParams(search).has('egg')) return null;

  function change(value) {
    const params = new URLSearchParams(search);
    params.set('egg', value);
    navigate({ search: params.toString(), hash }, { replace: true });
  }

  function find() {
    const target = document.querySelector('.puzzle-egg[data-next]') ||
      document.querySelector('.puzzle-egg');
    if (!target) return;
    target.focus({ preventScroll: true });
    target.classList.add('egg-located');
    target.addEventListener('blur', () => target.classList.remove('egg-located'), { once: true });
    target.scrollIntoView({ block: 'center' });
  }

  return (
    <div className="egg-preview">
      <div role="radiogroup" aria-label="Compare Easter eggs">
        {variants.map(id => (
          <label key={id}>
            <input type="radio" name="egg" checked={egg === id} onChange={() => change(id)} />
            {id.toUpperCase()}
          </label>
        ))}
      </div>
      <button type="button" onClick={find} title="Show the Easter egg" aria-label="Show the Easter egg">
        <FiCrosshair aria-hidden="true" />
      </button>
    </div>
  );
}

export function PuzzleEgg({ variant, children }) {
  return (
    <Link to="/puzzles" className={'puzzle-egg egg-' + variant} aria-label="Puzzles">
      {children}
    </Link>
  );
}

const pips = [[12, 12], [7, 7], [17, 17], [17, 7], [7, 17]];

function Die({ filled }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="4" fill="none" stroke="currentColor" strokeWidth="1.5" />
      {pips.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.55" fill={i < filled ? 'currentColor' : 'none'}
          stroke={i < filled ? 'none' : 'currentColor'} />
      ))}
    </svg>
  );
}

export function DiceEgg({ variant }) {
  const [count, setCount] = useState(0);
  const navigate = useNavigate();
  if (variant === 'x2') return <PuzzleEgg variant="x2"><Die filled={5} /></PuzzleEgg>;

  return (
    <button type="button" className="puzzle-egg egg-y4" aria-label={'Fill the die, ' + count + ' of 5'}
      onClick={() => count === 4 ? navigate('/puzzles') : setCount(count + 1)}>
      <Die filled={count} />
    </button>
  );
}

// Read the three dividers by pip count, independently of their section numbers.
export function useDividerSequence(enabled) {
  const [next, setNext] = useState(1);
  const navigate = useNavigate();
  useEffect(() => { if (!enabled) setNext(1); }, [enabled]);

  function choose(value) {
    if (value === next && next === 3) navigate('/puzzles');
    else if (value === next) setNext(next + 1);
    else setNext(value === 1 ? 2 : 1);
  }

  return value => enabled && (
    <button type="button" className="puzzle-egg egg-y3" data-next={value === next ? '' : undefined}
      aria-label={value + (value === 1 ? ' dot' : ' dots')} aria-pressed={value < next}
      onClick={() => choose(value)}>
      {Array.from({ length: value }, (_, i) => <span key={i} />)}
    </button>
  );
}
