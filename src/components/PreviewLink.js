import { useEffect, useId, useRef, useState } from 'react';
import SiteLink from './SiteLink';
import { PiEye, PiX } from 'react-icons/pi';

export default function PreviewLink({ href, label, image }) {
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
      <SiteLink href={href}
        onFocus={event => { if (event.target.matches(':focus-visible')) show(); }}
        onPointerEnter={event => { if (event.pointerType === 'mouse') show(); }}>
        {label}
      </SiteLink>
      <button type="button" aria-label={'Preview ' + label} aria-expanded={open}
        aria-controls={open ? id : undefined} onClick={() => open ? setOpen(false) : show()}>
        {open ? <PiX aria-hidden="true" /> : <PiEye aria-hidden="true" />}
      </button>
      {open && <span className={above ? 'preview above' : 'preview'} id={id}>
        <img src={image} alt="" />
      </span>}
    </span>
  );
}
