import { useEffect, useState } from 'react';
import './RandomWalkBackground.css';

const MAX_STEPS = 100;
const STEP_MS = 150;

// P(N >= 2) = .02, P(N >= 3) = .0002, P(N >= 4) = 0.
export function walkCount(draw) {
  if (draw < .0002) return 3;
  if (draw < .02) return 2;
  return 1;
}

function startWalk(width, height) {
  const gutter = Math.max(width * .085, (width - 890) / 2 - 12);
  const inset = gutter * (.15 + .7 * Math.random());
  const x = Math.random() < .5 ? inset : width - inset;
  const y = height * (.16 + .72 * Math.random());
  return { points: [[x, y]], hue: Math.floor(Math.random() * 360) };
}

function initialScene() {
  const { innerWidth: width, innerHeight: height } = window;
  const walks = Array.from({ length: walkCount(Math.random()) }, () => startWalk(width, height));
  return { width, height, walks, step: 0 };
}

function advance(scene, displacements) {
  const { width, height, walks } = scene;
  const next = walks.map(({ points, hue }, i) => {
    const [x, y] = points[points.length - 1];
    const [dx, dy] = displacements[i];
    const head = [
      Math.max(2, Math.min(width - 2, x + dx)),
      Math.max(2, Math.min(height - 2, y + dy)),
    ];
    // A path of 100 segments has 101 vertices, including the new head.
    return { points: [...points.slice(-MAX_STEPS), head], hue };
  });
  return { ...scene, step: scene.step + 1, walks: next };
}

export default function RandomWalkBackground() {
  const [scene, setScene] = useState(initialScene);
  const { width, height, walks, step } = scene;
  const count = walks.length;

  useEffect(() => {
    const media = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const size = Math.min(42, width * .052);
    let timer;
    function update() {
      clearInterval(timer);
      if (document.hidden || media?.matches) return;
      timer = setInterval(() => {
        const deltas = Array.from({ length: count }, () =>
          [(Math.random() - .5) * size, (Math.random() - .5) * size]);
        setScene(old => advance(old, deltas));
      }, STEP_MS);
    }
    update();
    media?.addEventListener('change', update);
    document.addEventListener('visibilitychange', update);
    return () => {
      clearInterval(timer);
      media?.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', update);
    };
  }, [count, width]);

  return (
    <svg className="random-walk-layer" viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none" aria-hidden="true">
      {walks.map(({ points, hue }, i) => {
        const tip = points[points.length - 1];
        const previous = points[points.length - 2];
        return (
          <g key={i} color={`hsl(${hue} 52% 39%)`}>
            <circle cx={points[0][0]} cy={points[0][1]} r="2" fill="currentColor" />
            <polyline points={points.slice(0, -1).join(' ')} fill="none" stroke="currentColor"
              strokeWidth="1.5" strokeLinejoin="round" />
            {previous && <line key={step} className="draw-line" pathLength="1"
              x1={previous[0]} y1={previous[1]} x2={tip[0]} y2={tip[1]}
              style={{ animationDuration: STEP_MS + 'ms' }} />}
          </g>
        );
      })}
    </svg>
  );
}
