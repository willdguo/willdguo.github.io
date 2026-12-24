import { Link, useLocation } from 'react-router-dom';

// Keep the chosen layout when following an internal link, including in a new tab.
export default function SiteLink({ to, ...props }) {
  const { search } = useLocation();
  return <Link {...props} to={{ pathname: to, search }} />;
}
