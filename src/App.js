import { useEffect, useRef } from 'react';
import { NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import './App.css';
import RandomWalkBackground from './components/RandomWalkBackground';
import { Portrait, Profiles } from './components/Profile';
import Teaching from './components/Teaching';
import { defaultLayout, layouts } from './data/layouts';
import Home from './pages/Home';
import About from './pages/About';
import Research from './pages/Research';
import Projects from './pages/Projects';
import PageNotFound from './components/PageNotFound';

function Compare({ variant }) {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  function choose(key) {
    const params = new URLSearchParams(search);
    params.set('compare', key);
    const target = { pathname, search: params.toString(), hash };
    // Follow the same material when a standalone page becomes a section.
    if (pathname.replace(/\/$/, '') === '/teaching' || hash === '#teaching') {
      const placement = layouts[key].teaching;
      target.pathname = { page: '/teaching', about: '/about', home: '/' }[placement];
      target.hash = placement === 'page' ? '' : '#teaching';
    }
    if (pathname.replace(/\/$/, '') === '/notes' || hash === '#notes') {
      target.pathname = layouts[key].separateNotes ? '/notes' : '/projects';
      target.hash = layouts[key].separateNotes ? '' : '#notes';
    }
    navigate(target, { replace: true });
  }
  return (
    <div className="compare" role="radiogroup" aria-label="Compare layouts">
      {Object.entries(layouts).map(([key, layout]) => (
        <label key={key}>
          <input type="radio" name="layout" checked={key === variant} onChange={() => choose(key)} />
          {key.toUpperCase()} <span>{layout.label}</span>
        </label>
      ))}
    </div>
  );
}

function Navigation({ layout }) {
  const { search, pathname: current } = useLocation();
  const items = [
    ['Home', '/'], ['About', '/about'], ['Research', '/research'],
    ...(layout.teaching === 'page' ? [['Teaching', '/teaching']] : []),
    ['Projects', '/projects'],
    ...(layout.separateNotes ? [['Notes', '/notes']] : []),
  ];
  return (
    <nav aria-label="Primary navigation">
      {items.map(([label, pathname]) => (
        <NavLink key={pathname} to={{ pathname: pathname === '/' && /^\/home\/?$/.test(current) ? '/home' : pathname, search }}>{label}</NavLink>
      ))}
    </nav>
  );
}

function Header({ layout, home }) {
  const nav = <Navigation layout={layout} />;
  if (!layout.sidebar) return <header>{nav}</header>;
  return (
    <header className="sidebar">
      <Portrait />
      {home ? <h1>William Guo</h1> : <span className="signature">William Guo</span>}
      {nav}
      <Profiles />
    </header>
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
    if (previous.current !== pathname && !document.activeElement.closest('.compare')) {
      document.getElementById('main-content').focus({ preventScroll: true });
    }
    previous.current = pathname;
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const { pathname, search } = useLocation();
  const requested = new URLSearchParams(search).get('compare');
  const variant = Object.hasOwn(layouts, requested) ? requested : defaultLayout;
  const layout = layouts[variant];
  const home = ['/', '/home', '/home/'].includes(pathname);
  return (
    <div className="app-shell" data-layout={variant}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      {(process.env.NODE_ENV === 'development' || requested) && <Compare variant={variant} />}
      <PagePosition />
      <RandomWalkBackground />
      <div className="site">
        <Header layout={layout} home={home} />
        <main id="main-content" tabIndex={-1}>
          <Routes>
            <Route path="/" element={<Home variant={variant} />} />
            <Route path="/home" element={<Home variant={variant} />} />
            <Route path="/about" element={<About layout={layout} />} />
            <Route path="/research" element={<Research layout={layout} />} />
            <Route path="/teaching" element={<><h1>Teaching</h1><section className="row"><h2>At Penn</h2><Teaching /></section></>} />
            <Route path="/projects" element={<Projects layout={layout} />} />
            <Route path="/notes" element={<Projects layout={layout} notesOnly />} />
            <Route path="*" element={<PageNotFound />} />
          </Routes>
          {!home && !layout.sidebar && <footer><Profiles /></footer>}
        </main>
      </div>
    </div>
  );
}
