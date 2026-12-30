import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FiCrosshair } from 'react-icons/fi';
import './PuzzleEgg.css';

// Milliseconds after the orbit. A reveal without a timer still holds the one.
const endings = {
  t1: { miss: 1200, win: 1200, countWin: true },
  t2: { miss: 1500, win: 1500, countWin: true },
  t3: { miss: 1650, win: 1000, countWin: false },
  t4: { miss: 1900, win: 1150, countWin: false },
};
const variants = Object.keys(endings);
const orbitTime = 760;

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
    const target = document.querySelector('[data-egg-target]');
    if (!target) return;
    target.focus({ preventScroll: true });
    target.classList.add('egg-located');
    target.addEventListener('blur', () => target.classList.remove('egg-located'), { once: true });
    target.scrollIntoView({ block: 'center' });
  }

  return (
    <div className="egg-preview">
      <div role="radiogroup" aria-label="Compare die animations">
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

const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export function useDividerSequence() {
  const [next, setNext] = useState(1);
  const [pulse, setPulse] = useState(0);
  const unlocked = next === 4;

  function choose(value) {
    if (unlocked) return;
    setNext(value === next ? next + 1 : value === 1 ? 2 : 1);
  }

  function marker(value) {
    return (
      <button type="button" className="divider-dots" data-egg-target={value === next || undefined}
        aria-label={value + (value === 1 ? ' dot' : ' dots')} aria-pressed={value < next}
        aria-disabled={unlocked} onClick={() => choose(value)}>
        <span key={pulse} className={pulse ? 'pips pulsing' : 'pips'} aria-hidden="true">
          {Array.from({ length: value }, (_, i) => <i key={i} />)}
        </span>
      </button>
    );
  }

  return { marker, unlocked, hint: () => setPulse(n => n + 1) };
}

// Every slot is equally likely. Repeat a face to give it more weight.
const faces = [1, 1, 1, 1, 1, 2, 3, 4, 5, 6];
export function rollFace(random = Math.random, slots = faces) {
  return slots[Math.floor(random() * slots.length)];
}

// The middle pip is number 4 in a three-by-three grid.
const positions = [[], [4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]];

function Pips({ face }) {
  return (
    <svg viewBox="0 0 30 30" fill="currentColor" aria-hidden="true">
      {positions[face].map((p, i) => (
        <circle key={p} cx={7 + p % 3 * 8} cy={7 + Math.floor(p / 3) * 8}
          r={face === 1 ? 3 : 2.15} style={{ '--i': i }} />
      ))}
    </svg>
  );
}

function OrbitDie({ variant, phase, face }) {
  const countdown = phase === 'result' && (face !== 1 || endings[variant].countWin);
  return (
    <span className="orbit-die" aria-hidden="true">
      <Pips face={phase === 'rolling' ? 5 : face} />
      {countdown && (
        <svg className="hold-ring" viewBox="0 0 40 40">
          {variant === 't2' && <circle className="track" cx="20" cy="20" r="18" />}
          <circle className="timer" cx="20" cy="20" r="18" pathLength="1" />
        </svg>
      )}
    </span>
  );
}

const ready = { phase: 'ready', face: 5 };

export function PuzzleDie({ variant }) {
  const { search } = useLocation();
  const preview = process.env.NODE_ENV !== 'production' && new URLSearchParams(search).has('egg');
  const [roll, setRoll] = useState(ready);
  const { phase, face } = roll;
  const control = useRef(null);
  const focusLink = useRef(false);
  const hold = face === 1 ? endings[variant].win : endings[variant].miss;
  const busy = phase === 'rolling' || phase === 'result';

  useEffect(() => {
    const button = control.current;
    if (document.activeElement?.matches('.divider-dots')) button.focus({ preventScroll: true });
    const rect = button.getBoundingClientRect();
    if (rect.top < 0 || rect.bottom > window.innerHeight) {
      button.scrollIntoView({ block: 'center', behavior: reducedMotion() ? 'instant' : 'smooth' });
    }
  }, []);

  // Start the reading time only once the result has been rendered.
  useEffect(() => {
    if (phase === 'rolling') {
      const timer = setTimeout(() => setRoll({ phase: 'result', face }), orbitTime);
      return () => clearTimeout(timer);
    }
    if (phase === 'result') {
      const timer = setTimeout(() => {
        focusLink.current = document.activeElement === control.current;
        setRoll(face === 1 ? { phase: 'won', face } : ready);
      }, hold);
      return () => clearTimeout(timer);
    }
    if (phase === 'won' && focusLink.current) control.current.focus({ preventScroll: true });
  }, [phase, face, hold]);

  function toss(sample) {
    if (busy) return;
    setRoll({ phase: reducedMotion() ? 'result' : 'rolling', face: sample ?? rollFace() });
  }

  const die = <OrbitDie variant={variant} phase={phase} face={face} />;
  const status = {
    ready: 'Die ready.', rolling: 'Rolling…', result: 'Rolled ' + face + '.', won: 'Puzzles unlocked.',
  };
  return (
    <div className={'die-stage ' + variant + ' ' + phase} data-face={phase === 'result' ? face : undefined}
      style={{ '--duration': orbitTime + 'ms', '--hold': hold + 'ms' }}>
      <span className="die-status" role="status">{status[phase]}</span>
      {phase === 'won' ? (
        <Link ref={control} to="/puzzles" className="die-control die-link" aria-label="Puzzles" data-egg-target>
          {die}
          <span className="die-label">Puzzles</span>
        </Link>
      ) : (
        <button type="button" ref={control} className="die-control" onClick={() => toss()} data-egg-target
          aria-disabled={phase !== 'ready'} aria-label="Roll die">{die}</button>
      )}
      {preview && (
        <div className="ending-samples" role="group" aria-label="Preview an outcome">
          <button type="button" onClick={() => toss(6)} aria-disabled={busy}>Test miss</button>
          <button type="button" onClick={() => toss(1)} aria-disabled={busy}>Test win</button>
        </div>
      )}
    </div>
  );
}
