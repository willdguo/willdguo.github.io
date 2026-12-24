import { useEffect, useRef, useState } from 'react';
import './RandomWalkBackground.css';

const STEP_SIZE = 48;
const MAX_SEGMENTS = 90;
const MAX_WALKS = 8;

function colorFor(id) {
  let hash = 0;
  for (let i = 0; i < id.length; i += 1) hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
  return `hsl(${hash % 360} 58% 42%)`;
}

function advance(walk) {
  const [x, y] = walk.path[walk.path.length - 1].end;
  const dx = (Math.random() - .5) * STEP_SIZE;
  const dy = (Math.random() - .5) * STEP_SIZE;
  const end = [
    Math.max(0, Math.min(window.innerWidth, x + dx)),
    Math.max(0, Math.min(window.innerHeight, y + dy)),
  ];
  const step = { start: [x, y], end, length: Math.hypot(dx, dy), index: walk.steps };
  return { ...walk, steps: walk.steps + 1, path: [...walk.path.slice(1 - MAX_SEGMENTS), step] };
}

export default function RandomWalkBackground() {
  const [walkers, setWalkers] = useState([]);
  const id = useRef(0);
  const active = walkers.length > 0;

  function launch({ clientX, clientY }) {
    const point = [clientX, clientY];
    const walk = {
      id: `walk-${Date.now()}-${++id.current}`, steps: 1,
      path: [{ start: point, end: point, length: 0, index: 0 }],
    };
    setWalkers(old => [...old.slice(1 - MAX_WALKS), walk]);
  }

  useEffect(() => {
    if (!active) return;
    const interval = window.setInterval(() => setWalkers(old => old.map(advance)), 220);
    return () => window.clearInterval(interval);
  }, [active]);

  return (
    <svg className="random-walk-layer" onClick={launch} aria-hidden="true">
      {walkers.map(walk => (
        <g key={walk.id} stroke={colorFor(walk.id)} strokeWidth="1.5">
          {walk.path.map(({ start, end, length, index }) => (
            <line className="draw-line" key={index}
              x1={start[0]} y1={start[1]} x2={end[0]} y2={end[1]}
              strokeDasharray={length} strokeDashoffset={length} />
          ))}
        </g>
      ))}
    </svg>
  );
}
