import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link, Navigate, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import './App.css';
import RandomWalkBackground from './components/RandomWalkBackground';
import Home from './pages/Home';
import Projects from './pages/Projects';
import PageNotFound from './components/PageNotFound';
import { Profiles } from './components/Profile';
import { EggPicker, selectedEgg } from './components/PuzzleEgg';
import './motion.css';

const Puzzles = lazy(() => import('./pages/Puzzles'));

function PagePosition() {
  const { pathname, hash } = useLocation();
  const previous = useRef(pathname);
  useEffect(() => {
    const section = hash && document.getElementById(hash.slice(1));
    if (section) section.scrollIntoView();
    else window.scrollTo(0, 0);
    const title = document.querySelector('h1')?.textContent;
    document.title = !title || title === 'William Guo' ? 'William Guo · UC San Diego' : title + ' · William Guo';
    if (previous.current !== pathname) {
      document.getElementById('main-content').focus({ preventScroll: true });
    }
    previous.current = pathname;
  }, [pathname, hash]);
  return null;
}

function ProofMark() {
  function toTop(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('top').focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' });
    if (window.location.hash) {
      window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search);
    }
  }

  return (
    <a className="proof-mark" href="#top" title="Back to top" onClick={toTop}>
      <span>Back to top</span>
    </a>
  );
}

export default function App() {
  const { pathname, search } = useLocation();
  const home = pathname === '/';
  const egg = home && selectedEgg(search);
  const [preview, setPreview] = useState(null);
  useEffect(() => {
    if (home) setPreview(new URLSearchParams(search).has('egg') ? egg : null);
  }, [egg, home, search]);
  const homePath = preview ? '/?egg=' + preview : '/';
  const [visit, setVisit] = useState(0);
  const projects = /^\/projects\/?$/.test(pathname);
  const puzzles = /^\/puzzles\/?$/.test(pathname);
  return (
    <div className="app-shell">
      <button className="skip-link" onClick={() => document.getElementById('main-content').focus()}>Skip to content</button>
      {projects && <RandomWalkBackground key={visit} />}
      <div className="site">
        <header id="top" tabIndex={-1}>
          <nav aria-label="Primary navigation">
            <NavLink to={homePath} end>Home</NavLink>
            <NavLink to="/projects" onClick={event => {
              if (projects && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
                setVisit(n => n + 1);
                window.scrollTo(0, 0);
              }
            }}>Projects</NavLink>
            {puzzles && <NavLink to="/puzzles">Puzzles</NavLink>}
          </nav>
          {home && <EggPicker egg={egg} />}
        </header>
        <main id="main-content" tabIndex={-1}>
          <Suspense fallback={<p role="status">Loading puzzles…</p>}>
            <PagePosition />
            <Routes>
              <Route path="/" element={<Home egg={egg} />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/puzzles" element={<Puzzles />} />
              {/* Keep bookmarks to former pages working. */}
              <Route path="/home" element={<Navigate replace to="/" />} />
              <Route path="/about" element={<Navigate replace to="/" />} />
              <Route path="/research" element={<Navigate replace to="/#publications" />} />
              <Route path="/teaching" element={<Navigate replace to="/#teaching" />} />
              <Route path="/notes" element={<Navigate replace to="/projects#notes" />} />
              <Route path="*" element={<PageNotFound />} />
            </Routes>
            <ProofMark />
          </Suspense>
        </main>
        {(projects || puzzles) && (
          <footer id="profiles">
            <Profiles />
            <Link className="return-home" to={homePath}><FiArrowLeft aria-hidden="true" /> Home</Link>
          </footer>
        )}
      </div>
    </div>
  );
}
