import { useEffect, useRef } from 'react';
import { Link, Navigate, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { FiArrowRight, FiArrowLeft } from 'react-icons/fi';
import './App.css';
import RandomWalkBackground from './components/RandomWalkBackground';
import Home from './pages/Home';
import Projects from './pages/Projects';
import PageNotFound from './components/PageNotFound';
import { Profiles } from './components/Profile';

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
  const { pathname } = useLocation();
  const projects = /^\/projects\/?$/.test(pathname);
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <PagePosition />
      <RandomWalkBackground />
      <div className="site">
        <header>
          <nav aria-label="Primary navigation">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/projects">Projects</NavLink>
          </nav>
        </header>
        <main id="main-content" tabIndex={-1}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            {/* Keep bookmarks to former pages working. */}
            <Route path="/home" element={<Navigate replace to="/" />} />
            <Route path="/about" element={<Navigate replace to="/" />} />
            <Route path="/research" element={<Navigate replace to="/#publications" />} />
            <Route path="/teaching" element={<Navigate replace to="/#teaching" />} />
            <Route path="/notes" element={<Navigate replace to="/projects#notes" />} />
            <Route path="*" element={<PageNotFound />} />
          </Routes>
        </main>
        <footer>
          {projects ? <Profiles /> : <Link to="/projects">Projects <FiArrowRight aria-hidden="true" /></Link>}
          {projects && <Link className="return-home" to="/"><FiArrowLeft aria-hidden="true" /> Home</Link>}
        </footer>
      </div>
    </div>
  );
}
