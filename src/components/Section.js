import { useEffect, useState } from 'react';
import NewTab from './NewTab';

export function SectionHeading({ number, id, children }) {
  return (
    <h2 aria-label={children}>
      <NewTab className="index-link" href={'#' + id} aria-label={'Link to ' + children}>
        [{String(number).padStart(2, '0')}]
      </NewTab>
      {children}
    </h2>
  );
}

export function Trail({ sections }) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const targets = sections.map(([id]) => document.getElementById(id));
    function update() {
      const height = window.innerHeight;
      const remaining = document.documentElement.scrollHeight - height - window.scrollY;
      const target = targets.findIndex(el => '#' + el.id === window.location.hash);
      if (target >= 0) {
        const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
        const top = targets[target].getBoundingClientRect().top;
        if (Math.abs(top - offset) <= 1 || (remaining <= 1 && top >= offset)) {
          setActive(target);
          return;
        }
      }
      // Let the reading line reach lower headings on short pages.
      const line = Math.max(height * .38, height - remaining - 100);
      const current = targets.filter(el => el.getBoundingClientRect().top <= line).length - 1;
      setActive(window.scrollY <= 1 ? 0 : Math.max(0, current));
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    window.addEventListener('hashchange', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      window.removeEventListener('hashchange', update);
    };
  }, [sections]);

  return (
    <div role="navigation" aria-label="On this page" className="trail" style={{ '--active': active }}>
      {sections.map(([id, label], i) => (
        <NewTab key={id} href={'#' + id} aria-current={i === active ? 'location' : undefined}>{label}</NewTab>
      ))}
    </div>
  );
}
