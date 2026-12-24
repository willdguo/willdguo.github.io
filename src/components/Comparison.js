import { useLocation, useNavigate } from 'react-router-dom';
import { FiRotateCcw } from 'react-icons/fi';

export const variants = { e1: 'Type', e2: 'Letter', e3: 'Dock', e4: 'List' };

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
    }
    // The same controls preview the links below the photo or in the Projects footer.
    const target = document.querySelector('.profile, footer');
    if (target) {
      const { top, bottom } = target.getBoundingClientRect();
      if (top < 48 || bottom > window.innerHeight) target.scrollIntoView({ block: 'nearest' });
    }
  }

  return (
    <div className="preview-bar">
      <div role="radiogroup" aria-label="Compare animations">
        {Object.entries(variants).map(([key, name]) => (
          <label key={key}>
            <input type="radio" name="motion" checked={selected === key} onChange={() => show(key)} />
            {key.toUpperCase()} <span>{name}</span>
          </label>
        ))}
      </div>
      <button type="button" onClick={() => show()} aria-label="Replay animation">
        <FiRotateCcw aria-hidden="true" /> Replay
      </button>
    </div>
  );
}
