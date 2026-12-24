import { useEffect, useRef } from 'react';
import { Link, Navigate, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { FiArrowUp, FiArrowRight, FiArrowLeft } from 'react-icons/fi';
import './App.css';
import RandomWalkBackground from './components/RandomWalkBackground';
import Home from './pages/Home';
import Projects from './pages/Projects';
import PageNotFound from './components/PageNotFound';
import { Profiles } from './components/Profile';
import { details, DetailContext } from './details';
import './details.css';

function Compare({ selected }) {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  function choose(value) {
    const next = new URLSearchParams(search);
    next.set('compare', value);
    navigate({ pathname, search: next.toString(), hash }, { replace: true });
  }
  return (
    <div className="compare" role="radiogroup" aria-label="Compare details">
      {Object.entries(details).map(([key, { name }]) => (
        <label key={key}>
          <input type="radio" name="details" checked={selected === key} onChange={() => choose(key)} />
          {key.toUpperCase()} <span>{name}</span>
        </label>
      ))}
    </div>
  );
}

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
  const selected = Object.hasOwn(details, requested) ? requested : 'd1';
  const projects = /^\/projects\/?$/.test(pathname);
  const homeLink = '/' + search;
  const projectsLink = '/projects' + search;
  return (
    <DetailContext.Provider value={details[selected]}>
      <div className="app-shell" data-detail={selected} id="top">
        <a className="skip-link" href="#main-content">Skip to content</a>
        {(process.env.NODE_ENV === 'development' || requested) && <Compare selected={selected} />}
        <PagePosition />
        <RandomWalkBackground />
        <div className="site">
          <header>
            <nav aria-label="Primary navigation">
              <NavLink to={homeLink} end>Home</NavLink>
              <NavLink to={projectsLink}>Projects</NavLink>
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
            {projects ? <Profiles /> : <Link to={projectsLink}>Projects <FiArrowRight aria-hidden="true" /></Link>}
            {projects && <Link className="return-home" to={homeLink}><FiArrowLeft aria-hidden="true" /> Home</Link>}
            <a href="#top">Back to top <FiArrowUp aria-hidden="true" /></a>
          </footer>
        </div>
      </div>
    </DetailContext.Provider>
  );
}
