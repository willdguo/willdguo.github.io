import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FiCrosshair } from 'react-icons/fi';
import { PiPuzzlePiece } from 'react-icons/pi';
import './PuzzleEgg.css';

const variants = ['x1', 'x2', 'x3', 'x4'];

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
    const target = document.querySelector('.puzzle-egg');
    target.focus({ preventScroll: true });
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

export function PuzzleEgg({ variant }) {
  const label = variant === 'x3' ? '2025 · Puzzles' : 'Puzzles';
  return (
    <Link to="/puzzles" className={'puzzle-egg egg-' + variant} aria-label={label}>
      {variant === 'x1' && <PiPuzzlePiece aria-hidden="true" />}
      {variant === 'x2' && (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="7" cy="7" r="1.55" /><circle cx="17" cy="7" r="1.55" />
          <circle cx="12" cy="12" r="1.55" />
          <circle cx="7" cy="17" r="1.55" /><circle cx="17" cy="17" r="1.55" />
        </svg>
      )}
      {variant === 'x3' && <>202<span>5<PiPuzzlePiece aria-hidden="true" /></span></>}
      {variant === 'x4' && <span className="index-link">[04]</span>}
      <span className="egg-hint" aria-hidden="true">Puzzles</span>
    </Link>
  );
}
