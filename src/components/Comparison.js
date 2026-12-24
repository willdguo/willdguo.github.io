import { useLocation, useNavigate } from 'react-router-dom';
import { FiRotateCcw } from 'react-icons/fi';

export const variants = {
  g1: ['Proof', 'The selected layout with a soft background behind each section number.'],
  h1: ['Dates', 'A fine timeline connects dates in News and Teaching. Projects have a matching date column.'],
  h2: ['Rules', 'Section titles sit in the divider lines for a more compact page.'],
  h3: ['Copy', 'Copy a paper citation or a project link using the small copy control.'],
  h4: ['Labels', 'Hover or focus a profile icon or paper resource to see its destination.'],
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
            {key.toUpperCase()} <span>{name}</span>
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
