import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './PuzzleEgg.css';

const orbitTime = 760;
const missTime = 1650;
const winTime = 1000;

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
      <button type="button" className="divider-dots"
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

// The first completed miss is remembered independently of solved puzzles.
const missKey = 'willdguo.puzzles.firstMissSeen';
let memoryOnlyMiss = false;

function hasSeenMiss() {
  if (memoryOnlyMiss) return true;
  try {
    return localStorage.getItem(missKey) === '1';
  } catch {
    return false;
  }
}

function rememberMiss() {
  try {
    localStorage.setItem(missKey, '1');
  } catch {
    // Keep rerolls working even in a browser with storage disabled.
    memoryOnlyMiss = true;
  }
}

const misses = [2, 3, 4, 5, 6];
// Ten of the fifteen equally likely slots are wins after the first miss.
const faces = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, ...misses];

export function rollFace(firstRoll, random = Math.random) {
  const slots = firstRoll ? misses : faces;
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

function OrbitDie({ phase, face }) {
  return (
    <span className="orbit-die" aria-hidden="true">
      <Pips face={phase === 'rolling' ? 5 : face} />
      {phase === 'result' && face !== 1 && (
        <svg className="hold-ring" viewBox="0 0 40 40">
          <circle cx="20" cy="20" r="18" pathLength="1" />
        </svg>
      )}
    </span>
  );
}

const ready = { phase: 'ready', face: 5 };

export function PuzzleDie() {
  const [roll, setRoll] = useState(ready);
  const { phase, face } = roll;
  const control = useRef(null);
  const focusLink = useRef(false);
  const hold = face === 1 ? winTime : missTime;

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
        if (face !== 1 && !hasSeenMiss()) rememberMiss();
        focusLink.current = document.activeElement === control.current;
        setRoll(face === 1 ? { phase: 'won', face } : ready);
      }, hold);
      return () => clearTimeout(timer);
    }
    if (phase === 'won' && focusLink.current) control.current.focus({ preventScroll: true });
  }, [phase, face, hold]);

  function toss() {
    if (phase !== 'ready') return;
    setRoll({ phase: reducedMotion() ? 'result' : 'rolling', face: rollFace(!hasSeenMiss()) });
  }

  const die = <OrbitDie phase={phase} face={face} />;
  const status = {
    ready: 'Die ready.', rolling: 'Rolling…', result: 'Rolled ' + face + '.', won: 'Puzzles unlocked.',
  };
  return (
    <div className={'die-stage ' + phase} data-face={phase === 'result' ? face : undefined}
      style={{ '--duration': orbitTime + 'ms', '--hold': hold + 'ms' }}>
      <span className="die-status" role="status">{status[phase]}</span>
      {phase === 'won' ? (
        <Link ref={control} to="/puzzles" className="die-control die-link" aria-label="Puzzles">
          {die}
          <span className="die-label">Puzzles</span>
        </Link>
      ) : (
        <button type="button" ref={control} className="die-control" onClick={toss}
          aria-disabled={phase !== 'ready'} aria-label="Roll die">{die}</button>
      )}
    </div>
  );
}
