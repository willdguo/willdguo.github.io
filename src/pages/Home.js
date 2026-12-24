import { Portrait, Profiles } from '../components/Profile';
import Paper from '../components/Paper';
import SiteLink from '../components/SiteLink';
import Teaching from '../components/Teaching';
import news from '../data/news';
import publications from '../data/publications';
import projects from '../data/projects';

const dateFormat = new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });

function News() {
  return (
    <section className="row news">
      <h2>Recent news</h2>
      <ul>
        {news.slice(0, 3).map(({ month, before, link, to, text }) => (
          <li key={month + text}>
            <time dateTime={month}>{dateFormat.format(new Date(month))}</time>
            <div>{before}{link && <SiteLink to={to}>{link}</SiteLink>}{text}</div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Notes() {
  return (
    <section className="row notes">
      <h2>Selected notes</h2>
      <ul>
        {projects.filter(project => project.note).slice(0, 2).map(project => (
          <li key={project.title}>
            <a href={project.link}>{project.title}</a>
            <div className="meta">{project.course} · PDF</div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Bio({ variant }) {
  return (
    <>
      <p>I’m a first-year CS PhD student at UC San Diego, advised by{' '}
        <a href="https://barnasaha.net/">Barna Saha</a>. I study randomized and approximation algorithms.</p>
      <p>How much time or memory can we save if we allow a small error? I’m especially interested
        in this question for streams of data and high-dimensional problems.</p>
      {variant === 'c1' && (
        <p>I studied computer science and statistics at Penn. My earlier work involved stochastic processes
          and how people learn from each other in networks.</p>
      )}
      {variant === 'c1' && <p>Outside research, I enjoy pickup soccer and volleyball, piano, and bouldering.</p>}
    </>
  );
}

function Intro({ variant, paper }) {
  if (variant === 'c4') return <div className="rail-bio"><Bio variant={variant} /></div>;
  return (
    <section className="intro">
      <div className="identity">
        <Portrait />
        <Profiles />
      </div>
      <h1>William Guo</h1>
      <div className="bio">
        <Bio variant={variant} />
        {variant === 'c2' && <p>I previously studied computer science and statistics at Penn.{' '}
          <SiteLink to="/about">More about me</SiteLink></p>}
        {variant === 'c3' && paper && (
          <section className="spotlight">
            <h2>{paper.question || paper.title}</h2>
            <p>{paper.summary}</p>
            <div className="resources">
              <SiteLink to="/research">{paper.venue} {paper.year} paper</SiteLink>
              {paper.pdf && <a href={paper.pdf}>PDF</a>}
            </div>
          </section>
        )}
      </div>
    </section>
  );
}

export default function Home({ variant }) {
  const paper = publications[0];
  return (
    <>
      <Intro variant={variant} paper={paper} />
      {variant === 'c3' ? (
        <div className="split"><News /><Notes /></div>
      ) : <News />}
      {variant === 'c1' && <>
        {paper && <section className="row"><h2>Publication</h2><Paper paper={paper} /></section>}
        <section className="row" id="teaching"><h2>Teaching</h2><Teaching /></section>
      </>}
      {variant === 'c4' && <>
        {paper && <section className="row"><h2>Publication</h2><Paper paper={paper} /></section>}
        <Notes />
      </>}
    </>
  );
}
