import { useEffect, useRef, useState } from 'react';
import './RandomWalkBackground.css';

const MAX_STEPS = 100;
const STEP_MS = 150;

// The final 2% starts at three walks, halving for each additional walk.
export function walkCount(draw) {
  if (draw < .595) return 1;
  if (draw < .98) return 2;
  let count = 3;
  for (let tail = .01; draw >= 1 - tail && tail > Number.EPSILON / 4; tail /= 2) {
    count++;
  }
  return count;
}

function startWalk(width, height) {
  const gutter = Math.max(width * .085, (width - 890) / 2 - 12);
  const inset = gutter * (.15 + .7 * Math.random());
  const x = Math.random() < .5 ? inset : width - inset;
  const y = height * (.16 + .72 * Math.random());
  return { start: [x, y], hue: Math.floor(Math.random() * 360) };
}

function initialScene() {
  const { innerWidth: width, innerHeight: height } = window;
  const walks = Array.from({ length: walkCount(Math.random()) }, () => startWalk(width, height));
  return { width, height, walks };
}

function interpolate([x, y], [toX, toY], fraction) {
  return [x + (toX - x) * fraction, y + (toY - y) * fraction];
}

function createTrail(group, start, width, height) {
  const dot = group.querySelector('circle');
  const path = group.querySelector('polyline');
  const size = Math.min(42, width * .052);
  const points = [start];
  let head = start;
  let middle = '';

  function nextPoint([x, y]) {
    return [
      Math.max(2, Math.min(width - 2, x + (Math.random() - .5) * size)),
      Math.max(2, Math.min(height - 2, y + (Math.random() - .5) * size)),
    ];
  }
  let target = nextPoint(head);

  return {
    advance() {
      head = target;
      target = nextPoint(head);
      points.push(head);
      if (points.length > MAX_STEPS + 1) points.shift();
      // Reuse the stationary portion between frames.
      middle = points.slice(1).join(' ');
    },
    draw(fraction) {
      // After step 100, the two partial segments together account for one step.
      const tail = points.length > MAX_STEPS
        ? interpolate(points[0], points[1], fraction)
        : start;
      const tip = interpolate(head, target, fraction);
      dot.setAttribute('cx', tail[0]);
      dot.setAttribute('cy', tail[1]);
      path.setAttribute('points', `${tail} ${middle} ${tip}`);
    },
  };
}

export default function RandomWalkBackground() {
  const [{ width, height, walks }] = useState(initialScene);
  const layer = useRef(null);

  useEffect(() => {
    const media = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const trails = walks.map(({ start }, i) => createTrail(layer.current.children[i], start, width, height));
    let frame;
    let previous = null;
    let elapsed = 0;

    function animate(now) {
      // A stalled frame should never cause a burst of skipped steps.
      if (previous !== null) elapsed += Math.min(now - previous, STEP_MS);
      previous = now;
      if (elapsed >= STEP_MS) {
        elapsed -= STEP_MS;
        trails.forEach(trail => trail.advance());
      }
      trails.forEach(trail => trail.draw(elapsed / STEP_MS));
      frame = requestAnimationFrame(animate);
    }

    function update() {
      cancelAnimationFrame(frame);
      previous = null;
      if (!document.hidden && !media?.matches) frame = requestAnimationFrame(animate);
    }
    update();
    media?.addEventListener('change', update);
    document.addEventListener('visibilitychange', update);
    return () => {
      cancelAnimationFrame(frame);
      media?.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', update);
    };
  }, [walks, width, height]);

  return (
    <svg ref={layer} className="random-walk-layer" viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none" aria-hidden="true">
      {walks.map(({ start, hue }, i) => (
        <g key={i} color={`hsl(${hue} 52% 39%)`}>
          <circle cx={start[0]} cy={start[1]} r="2" fill="currentColor" />
          <polyline fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
        </g>
      ))}
    </svg>
  );
}
