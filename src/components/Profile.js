import { useContext } from 'react';
import { FaGithub, FaGoogleScholar, FaLinkedin } from 'react-icons/fa6';
import { FiMail } from 'react-icons/fi';
import { PiEnvelopeSimple, PiGithubLogo, PiGraduationCap, PiLinkedinLogo } from 'react-icons/pi';
import { DetailContext } from '../details';
import portrait from '../images/willguo6.png';

export function Portrait() {
  return <img className="portrait" src={portrait} alt="" width="184" height="206" />;
}

const profiles = [
  { label: 'Email wig001@ucsd.edu', href: 'mailto:wig001@ucsd.edu', solid: FiMail, line: PiEnvelopeSimple },
  { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=HwEGXIQAAAAJ', solid: FaGoogleScholar, line: PiGraduationCap },
  { label: 'GitHub', href: 'https://github.com/willdguo', solid: FaGithub, line: PiGithubLogo },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/willdguo/', solid: FaLinkedin, line: PiLinkedinLogo },
];

export function Profiles() {
  const { icons } = useContext(DetailContext);
  return (
    <div className="profile-links">
      {profiles.map(profile => {
        const Icon = profile[icons];
        return (
          <a href={profile.href} key={profile.label} aria-label={profile.label} title={profile.label}>
            <Icon aria-hidden="true" focusable="false" />
          </a>
        );
      })}
    </div>
  );
}
