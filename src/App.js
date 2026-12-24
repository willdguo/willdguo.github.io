import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { FiArrowLeft, FiPrinter } from 'react-icons/fi';
import './App.css';
import RandomWalkBackground from './components/RandomWalkBackground';
import Home from './pages/Home';
import Projects from './pages/Projects';
import PageNotFound from './components/PageNotFound';
import { Profiles } from './components/Profile';
import { Comparison, variants } from './components/Comparison';
import './motion.css';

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

export default function App() {
  const { pathname, search } = useLocation();
  const requested = new URLSearchParams(search).get('compare');
  const variant = Object.hasOwn(variants, requested) ? requested : 'base';
  const [replay, setReplay] = useState(0);
  const [visit, setVisit] = useState(0);
  const preview = process.env.NODE_ENV === 'development' || Object.hasOwn(variants, requested);
  const projects = /^\/projects\/?$/.test(pathname);
  return (
    <div className="app-shell" data-motion={variant}>
      <button className="skip-link" onClick={() => document.getElementById('main-content').focus()}>Skip to content</button>
      {preview && <Comparison selected={variant} replay={() => setReplay(n => n + 1)} />}
      <PagePosition />
      {projects && <RandomWalkBackground key={visit} />}
      <div className="site">
        <header>
          <nav aria-label="Primary navigation">
            <NavLink to={'/' + search} end>Home</NavLink>
            <NavLink to={'/projects' + search} onClick={event => {
              if (projects && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
                setVisit(n => n + 1);
                window.scrollTo(0, 0);
              }
            }}>Projects</NavLink>
            {variant === 'i4' && (
              <button type="button" className="print-page" onClick={() => window.print()}>
                <FiPrinter aria-hidden="true" /> Print / Save PDF
              </button>
            )}
          </nav>
        </header>
        <main id="main-content" tabIndex={-1}>
          <Routes>
            <Route path="/" element={<Home variant={variant} replay={replay} />} />
            <Route path="/projects" element={<Projects variant={variant} replay={replay} />} />
            {/* Keep bookmarks to former pages working. */}
            <Route path="/home" element={<Navigate replace to="/" />} />
            <Route path="/about" element={<Navigate replace to="/" />} />
            <Route path="/research" element={<Navigate replace to="/#publications" />} />
            <Route path="/teaching" element={<Navigate replace to="/#teaching" />} />
            <Route path="/notes" element={<Navigate replace to="/projects#notes" />} />
            <Route path="*" element={<PageNotFound />} />
          </Routes>
        </main>
        {projects && (
          <footer id="profiles">
            <Profiles />
            <Link className="return-home" to={'/' + search}><FiArrowLeft aria-hidden="true" /> Home</Link>
          </footer>
        )}
      </div>
    </div>
  );
}
