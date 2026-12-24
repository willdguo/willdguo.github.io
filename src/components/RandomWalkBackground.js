import { useEffect, useState } from 'react';
import './RandomWalkBackground.css';

const STEPS = 60;
const STEP_MS = 75;

// P(N >= 2) = .02, P(N >= 3) = .0002, P(N >= 4) = 0.
export function walkCount(draw) {
  if (draw < .0002) return 3;
  if (draw < .02) return 2;
  return 1;
}

function makeWalk(width, height) {
  // Sample in the two outside gutters, even on phones with a narrow page margin.
  const gutter = Math.max(width * .085, (width - 890) / 2 - 12);
  const inset = gutter * (.15 + .7 * Math.random());
  const start = [Math.random() < .5 ? inset : width - inset, height * (.16 + .72 * Math.random())];
  const step = Math.min(42, width * .052);
  const path = [];
  let [x, y] = start;
  for (let i = 0; i < STEPS; i++) {
    const nx = Math.max(2, Math.min(width - 2, x + (Math.random() - .5) * step));
    const ny = Math.max(2, Math.min(height - 2, y + (Math.random() - .5) * step));
    path.push({ x, y, nx, ny });
    x = nx;
    y = ny;
  }
  return { start, path, hue: Math.floor(Math.random() * 360) };
}

export default function RandomWalkBackground() {
  const [scene] = useState(() => {
    const { innerWidth: width, innerHeight: height } = window;
    const walks = Array.from({ length: walkCount(Math.random()) }, () => makeWalk(width, height));
    return { width, height, walks };
  });
  const [reduced, setReduced] = useState(() => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const media = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!media) return;
    const update = () => setReduced(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  if (reduced) return null;
  return (
    <svg className="random-walk-layer" viewBox={`0 0 ${scene.width} ${scene.height}`}
      preserveAspectRatio="none" aria-hidden="true">
      {scene.walks.map(({ start, path, hue }, i) => (
        <g key={i} color={`hsl(${hue} 52% 39%)`}>
          <circle cx={start[0]} cy={start[1]} r="2.5" fill="currentColor" />
          {path.map(({ x, y, nx, ny }, j) => (
            <line className="draw-line" key={j} x1={x} y1={y} x2={nx} y2={ny}
              pathLength="1" style={{ animationDelay: j * STEP_MS + 'ms', animationDuration: STEP_MS + 'ms' }} />
          ))}
        </g>
      ))}
    </svg>
  );
}
