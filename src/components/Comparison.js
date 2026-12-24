import { useLocation, useNavigate } from 'react-router-dom';
import { FiRotateCcw } from 'react-icons/fi';

export const variants = {
  base: ['Merged', 'Dates, dividers and destination labels. Open Projects to see a walk in the margin.'],
  i1: ['Cite', 'Under Publications, open the proceedings or download a BibTeX entry.'],
  i2: ['Filter', 'On Projects, filter by notes, course projects, software or writing.'],
  i3: ['Gallery', 'On Projects, select an image to inspect it at a larger size.'],
  i4: ['Print', 'Use Print / Save PDF on either page for a clean paper copy.'],
};

export function Comparison({ selected, replay }) {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();

  function show(key) {
    if (key) {
      const next = new URLSearchParams(search);
      next.set('compare', key);
      navigate({ pathname, search: next.toString(), hash }, { replace: true });
    } else {
      replay();
      window.scrollTo(0, 0);
    }
  }

  return (
    <div className="preview-bar">
      <div role="radiogroup" aria-label="Compare details">
        {Object.entries(variants).map(([key, [name]]) => (
          <label key={key}>
            <input type="radio" name="motion" checked={selected === key} onChange={() => show(key)} />
            {key === 'base' ? 'Base' : key.toUpperCase()} {key !== 'base' && <span>{name}</span>}
          </label>
        ))}
      </div>
      <button type="button" onClick={() => show()} aria-label="Replay title animation">
        <FiRotateCcw aria-hidden="true" /> Replay
      </button>
      <p className="hint">{variants[selected][1]}</p>
    </div>
  );
}
