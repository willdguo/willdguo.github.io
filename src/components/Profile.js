import { PiEnvelopeSimple, PiGithubLogo, PiGraduationCap, PiLinkedinLogo } from 'react-icons/pi';
import portrait from '../images/willguo6.png';

export function Portrait() {
  return <img className="portrait" src={portrait} alt="" width="184" height="206" />;
}

const profiles = [
  { label: 'Email wig001@ucsd.edu', href: 'mailto:wig001@ucsd.edu', icon: PiEnvelopeSimple },
  { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=HwEGXIQAAAAJ', icon: PiGraduationCap },
  { label: 'GitHub', href: 'https://github.com/willdguo', icon: PiGithubLogo },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/willdguo/', icon: PiLinkedinLogo },
];

export function Profiles() {
  return (
    <div className="profile-links">
      {profiles.map(({ label, href, icon: Icon }) => (
        <a href={href} key={label} aria-label={label} title={label}>
          <Icon aria-hidden="true" focusable="false" />
        </a>
      ))}
    </div>
  );
}
