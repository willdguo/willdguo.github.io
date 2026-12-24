import { useEffect, useId, useRef, useState } from 'react';
import { PiEye, PiX } from 'react-icons/pi';

export default function PreviewLink({ href, label, children }) {
  const [open, setOpen] = useState(false);
  const [above, setAbove] = useState(false);
  const anchor = useRef(null);
  const id = useId();

  function show() {
    const { bottom, top } = anchor.current.getBoundingClientRect();
    setAbove(window.innerHeight - bottom < 235 && top > 310);
    setOpen(true);
  }

  useEffect(() => {
    if (!open) return;
    const dismiss = event => {
      if (event.key === 'Escape' || (event.type === 'pointerdown' && !anchor.current.contains(event.target))) {
        setOpen(false);
      }
    };
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('keydown', dismiss);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('keydown', dismiss);
    };
  }, [open]);

  return (
    <span className="peek" ref={anchor}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
      onPointerLeave={event => { if (event.pointerType === 'mouse') setOpen(false); }}>
      <a href={href} onFocus={show} onPointerEnter={event => { if (event.pointerType === 'mouse') show(); }}>{label}</a>
      <button type="button" aria-label={'Preview ' + label} aria-expanded={open}
        aria-controls={open ? id : undefined} onClick={() => open ? setOpen(false) : show()}>
        {open ? <PiX /> : <PiEye />}
      </button>
      {open && <span className={above ? 'preview above' : 'preview'} id={id}>{children}</span>}
    </span>
  );
}
