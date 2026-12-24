import { useEffect, useRef, useState } from 'react';
import {
  PiEnvelopeSimple, PiEnvelopeOpen, PiGithubLogo, PiGraduationCap, PiLinkedinLogo,
  PiGithubLogoFill, PiLinkedinLogoFill, PiPaperPlaneTilt,
} from 'react-icons/pi';
import { SiGooglescholar } from 'react-icons/si';
import { FiArrowUpRight } from 'react-icons/fi';
import portrait from '../images/willguo6.png';

const email = 'wig001@ucsd.edu';
const profiles = [
  { label: email, href: 'mailto:' + email, icon: PiEnvelopeSimple },
  { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=HwEGXIQAAAAJ', icon: PiGraduationCap, filled: SiGooglescholar },
  { label: 'GitHub', href: 'https://github.com/willdguo', icon: PiGithubLogo, filled: PiGithubLogoFill },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/willdguo/', icon: PiLinkedinLogo, filled: PiLinkedinLogoFill },
];

export function Portrait() {
  return <img className="portrait" src={portrait} alt="" width="184" height="206" />;
}

export function Name({ variant }) {
  const name = 'William Guo';
  if (variant !== 'e1') return <h1>{name}</h1>;
  return (
    <h1 aria-label={name}>
      <span className="type-name" aria-hidden="true">
        {Array.from(name, (letter, i) => <span key={i} style={{ '--i': i }}>{letter}</span>)}
      </span>
    </h1>
  );
}

export function Profiles({ variant, inFooter = false }) {
  const links = useRef(null);
  const [waiting, setWaiting] = useState(inFooter && typeof IntersectionObserver !== 'undefined');

  useEffect(() => {
    if (!waiting) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setWaiting(false);
    }, { threshold: .5 });
    observer.observe(links.current);
    return () => observer.disconnect();
  }, [waiting]);

  return (
    <div ref={links} className={waiting ? 'profile-links waiting' : 'profile-links'}
      onFocus={() => setWaiting(false)}>
      {profiles.map(({ label, href, icon, filled }, i) => {
        const mail = i === 0;
        const Icon = mail && variant === 'e4' ? PiPaperPlaneTilt
          : variant === 'e3' && filled ? filled : icon;
        return (
          <a key={href} href={href} style={{ '--i': i }}
            aria-label={mail ? 'Email ' + email : label}
            title={variant === 'e1' || (variant === 'e2' && !mail) ? label : undefined}>
            <span className="symbol" aria-hidden="true">
              <Icon />
              {variant === 'e2' && mail && <PiEnvelopeOpen />}
            </span>
            {(variant === 'e3' || variant === 'e4' || (variant === 'e2' && mail)) && (
              <span className="caption" aria-hidden="true">{label}</span>
            )}
            {variant === 'e4' && <FiArrowUpRight className="outbound" aria-hidden="true" />}
          </a>
        );
      })}
    </div>
  );
}
