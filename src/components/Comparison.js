import { useLocation, useNavigate } from 'react-router-dom';
import { FiRotateCcw } from 'react-icons/fi';

export const variants = {
  g1: ['Proof', 'Numbered headings and previews. Hover, focus or tap the eye on a touch screen.'],
  g2: ['Margin', 'Section numbers sit in the margin, aligned with the headings.'],
  g3: ['Links', 'Small arrows mark resource titles. Paper links have a subtle background.'],
  g4: ['Focus', 'Hover over a row or tab to a link to highlight the entry you’re reading.'],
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
