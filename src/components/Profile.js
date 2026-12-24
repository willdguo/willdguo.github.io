import portrait from '../images/willguo6.png';

export function Portrait() {
  return <img className="portrait" src={portrait} alt="" width="184" height="206" />;
}

export function Profiles() {
  return (
    <div className="profile-links">
      <a href="mailto:wig001@ucsd.edu">wig001@ucsd.edu</a>
      <a href="https://scholar.google.com/citations?user=HwEGXIQAAAAJ">Google Scholar</a>
      <a href="https://github.com/willdguo">GitHub</a>
      <a href="https://www.linkedin.com/in/willdguo/">LinkedIn</a>
    </div>
  );
}
