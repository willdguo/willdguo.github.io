import { useEffect, useRef, useState } from 'react';
import { PiEnvelopeSimple, PiGithubLogo, PiGraduationCap, PiLinkedinLogo, PiCopy, PiCheck } from 'react-icons/pi';
import portrait from '../images/willguo6.png';

const email = 'wig001@ucsd.edu';
const profiles = [
  { label: 'Email ' + email, href: 'mailto:' + email, icon: PiEnvelopeSimple },
  { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=HwEGXIQAAAAJ', icon: PiGraduationCap },
  { label: 'GitHub', href: 'https://github.com/willdguo', icon: PiGithubLogo },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/willdguo/', icon: PiLinkedinLogo },
];

export function Portrait() {
  return <img className="portrait" src={portrait} alt="" width="184" height="206" />;
}

function CopyEmail() {
  const [status, setStatus] = useState('');
  const text = useRef(null);
  useEffect(() => {
    if (!status) return;
    const timer = window.setTimeout(() => setStatus(''), 1800);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus('Copied');
    } catch {
      const range = document.createRange();
      range.selectNodeContents(text.current);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      setStatus('Selected for copying');
    }
  }

  return (
    <div className="copy-email">
      <a href={'mailto:' + email} ref={text}>{email}</a>
      <button type="button" onClick={copy} aria-label="Copy email address" title="Copy email address">
        {status === 'Copied' ? <PiCheck aria-hidden="true" /> : <PiCopy aria-hidden="true" />}
      </button>
      <span role="status">{status}</span>
    </div>
  );
}

export function Profiles({ variant }) {
  return (
    <div className="contacts">
      <div className="profile-links">
        {profiles.map(({ label, href, icon: Icon }) => (
          <a key={href} href={href} aria-label={label} title={label}>
            <Icon aria-hidden="true" />
          </a>
        ))}
      </div>
      {variant === 'f2' && <CopyEmail />}
    </div>
  );
}
