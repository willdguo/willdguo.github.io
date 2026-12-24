import { NavLink, Route, Routes, useLocation, useSearchParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import './App.css';
import RandomWalkBackground from './components/RandomWalkBackground';
import Home from './pages/Home';
import Research from './pages/Research';
import Projects from './pages/Projects';
import PageNotFound from './components/PageNotFound';
import './drafts.css';

const designs = { original: 'Original', a: 'Classic', b: 'Compact', c: 'Margin', d: 'Paper' };

function Compare({ design, select }) {
  return (
    <div className="compare" role="radiogroup" aria-label="Compare designs">
      {Object.entries(designs).map(([key, label]) => (
        <label key={key}>
          <input type="radio" name="design" checked={key === design} onChange={() => select(key)} />
          {key !== 'original' && key.toUpperCase()}
          <span>{label}</span>
        </label>
      ))}
    </div>
  );
}

const navItems = [
  ['Research', '/research'],
  ['Projects / Notes', '/projects'],
];

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Header({ draft }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header className="site-header">
      <div className="nav-shell">
        {!draft && <NavLink className="wordmark" to={'/' + location.search}>William Guo</NavLink>}
        {!draft && <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="site-nav">
          <span className="sr-only">Toggle navigation</span>
          <span /><span /><span />
        </button>}
        <nav id="site-nav" className={open ? 'site-nav is-open' : 'site-nav'} aria-label="Primary navigation">
          {draft && <NavLink to={'/' + location.search} className={() => ['/', '/home'].includes(location.pathname) ? 'active' : undefined}>About</NavLink>}
          {navItems.map(([label, path]) => (
            <NavLink key={path} to={path + location.search} className={({ isActive }) => isActive ? 'active' : undefined}>{label}</NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Footer({ draft }) {
  return (
    <footer className="site-footer">
      {!draft && <div><strong>William Guo</strong><br /><span>Algorithms · probability · theory</span></div>}
      <div className="footer-links">
        <a href="mailto:wig001@ucsd.edu">Email</a>
        <a href="https://scholar.google.com/citations?user=HwEGXIQAAAAJ" target="_blank" rel="noreferrer">Google Scholar</a>
        <a href="https://github.com/willdguo" target="_blank" rel="noreferrer">GitHub</a>
      </div>
    </footer>
  );
}

export default function App() {
  const [params, setParams] = useSearchParams();
  const design = params.get('compare');
  const comparing = Object.hasOwn(designs, design);
  const draft = comparing && design !== 'original';
  const home = <Home draft={draft} />;
  return (
    <div className="app-shell" data-design={draft ? design : undefined}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      {comparing && <Compare design={design} select={compare => setParams({ compare }, { replace: true })} />}
      <ScrollToTop />
      <Header draft={draft} />
      <RandomWalkBackground />
      <main id="main-content">
        <Routes>
          <Route path="/" element={home} />
          <Route path="/home" element={home} />
          <Route path="/research" element={<Research />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </main>
      <Footer draft={draft} />
    </div>
  );
}
