import { PiEnvelopeSimple, PiGithubLogo, PiGraduationCap, PiLinkedinLogo } from 'react-icons/pi';
import SiteLink from './SiteLink';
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

export function Profiles({ variant }) {
  return (
    <div className="profile-links">
      {profiles.map(({ label, href, icon: Icon }) => (
        <SiteLink key={href} href={href} aria-label={label}
          title={variant === 'h4' ? undefined : label}>
          <Icon aria-hidden="true" />
          {variant === 'h4' && <span className="destination" aria-hidden="true">{label.replace('Email ', '')}</span>}
        </SiteLink>
      ))}
    </div>
  );
}
