import { PiEnvelopeSimple, PiGithubLogo, PiGraduationCap, PiLinkedinLogo } from 'react-icons/pi';
import NewTab from './NewTab';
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

export function Profiles() {
  return (
    <div className="profile-links">
      {profiles.map(({ label, href, icon: Icon }) => (
        <NewTab key={href} href={href} aria-label={label} title={label}>
          <Icon aria-hidden="true" />
        </NewTab>
      ))}
    </div>
  );
}
