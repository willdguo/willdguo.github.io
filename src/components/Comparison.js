import { useLocation, useNavigate } from 'react-router-dom';
import { FiRotateCcw } from 'react-icons/fi';

export const variants = {
  e1: ['Type', 'Only the name types in on Home. Projects opens with a static title.'],
  f1: ['Proof', 'Try both page titles. Use the numbered section links to jump to a heading.'],
  f2: ['Postcard', 'Hover over the portrait on Home. Try copying the email address.'],
  f3: ['Previews', 'Hover or focus the paper or project titles. On a touch screen, tap the preview icon.'],
  f4: ['Trail', 'Follow the marker as you scroll, or jump to a section using its label.'],
};

export function Comparison({ selected, replay, projects }) {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const animated = !projects || selected === 'f1' || selected === 'f4';

  function show(key) {
    if (key) {
      const next = new URLSearchParams(search);
      next.set('compare', key);
      navigate({ pathname, search: next.toString() }, { replace: true });
    } else {
      replay();
    }
    window.scrollTo(0, 0);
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
      <button type="button" onClick={() => show()} aria-label="Replay title animation" disabled={!animated}>
        <FiRotateCcw aria-hidden="true" /> Replay
      </button>
      <p className="hint">{variants[selected][1]}</p>
    </div>
  );
}
