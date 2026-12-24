import { Link, useLocation } from 'react-router-dom';
import profile from '../images/willguo6.png';
import publications from '../data/publications';

function Teaching() {
  const teaching = [
    { term: 'Spring 2026', code: 'EAS 5160 / 5170', course: 'Mathematical Foundations of Machine Learning', detail: 'Online' },
    { term: 'Fall 2025', code: 'ESE 5300', course: 'Elements of Probability Theory', detail: 'Head TA' },
    { term: 'Spring 2025', code: 'CIS 3200', course: 'Introduction to Algorithms', detail: 'Head of Homework Committee' },
    { term: 'Spring & Fall 2024', code: 'CIS 1600', course: 'Discrete Math', detail: 'Head of Homework Committee' },
  ];

  return (
    <section className="home-section" aria-labelledby="teaching-heading">
      <div className="section-heading">
        <h2 id="teaching-heading">Teaching</h2>
      </div>
      <ul className="teaching-list">
        {teaching.map(({ term, code, course, detail }) => (
          <li key={code}>
            <time>{term}</time>
            <div><strong>{code}: {course}</strong><span>{detail}</span></div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function Home({ draft }) {
  const { search } = useLocation();
  const paper = publications[0];
  const coauthors = paper.authors.filter(author => author !== 'William Guo');

  return (
    <div className="page-shell home-page">
      <section className="home-introduction">
        <div className="home-copy">
          <h1>William Guo</h1>
          {!draft && <p className="home-role">Computer Science PhD student at UC San Diego</p>}
          <figure className="home-photo">
            <img src={profile} alt={draft ? '' : 'William Guo'} />
          </figure>
          {draft ? <p>
            I’m a first-year CS PhD student at UC San Diego, advised by{' '}
            <a href="https://barnasaha.net/">Barna Saha</a>. I study randomized and approximation
            algorithms. How much time or memory can we save if we allow a small error?
            I’m especially interested in this question for streams of data and high-dimensional problems.
          </p> : <p>
            I am a first-year PhD student advised by{' '}
            <a href="https://barnasaha.net/" target="_blank" rel="noreferrer">Barna Saha</a>.
            I am broadly interested in theoretical computer science, especially randomized and
            approximation algorithms. I am also interested in streaming algorithms,
            high-dimensional problems, and stochastic processes.
          </p>}
          {draft ? <p>
            I earned a dual degree in computer science and statistics at Penn, where I worked with{' '}
            <a href="https://sites.google.com/site/erikwaing/home?authuser=0">Erik Waingarten</a> on
            algorithms for massive data. At the DIMACS REU,{' '}
            <a href="https://sites.rutgers.edu/jie-gao/about/">Jie Gao</a> and I studied how
            people learn from their neighbors when they make decisions in random order.
            I spent summer 2026 at the Max Planck Institute for Informatics with{' '}
            <a href="https://sites.google.com/view/guyeven/">Guy Even</a> and{' '}
            <a href="https://danidorfman.com/">Dani Dorfman</a>.
          </p> : <p>
            Before UC San Diego, I completed a dual degree in computer science and statistics at
            the University of Pennsylvania. At Penn, I worked with{' '}
            <a href="https://sites.google.com/site/erikwaing/home?authuser=0" target="_blank" rel="noreferrer">Erik Waingarten</a>{' '}
            on algorithms for massive data. I also studied learning in random-order networks with{' '}
            <a href="https://sites.rutgers.edu/jie-gao/about/" target="_blank" rel="noreferrer">Jie Gao</a>{' '}
            through the DIMACS REU. In summer 2026, I worked at the Max Planck Institute for
            Informatics with <a href="https://sites.google.com/view/guyeven/" target="_blank" rel="noreferrer">Guy Even</a> and{' '}
            <a href="https://danidorfman.com/" target="_blank" rel="noreferrer">Dani Dorfman</a>.
          </p>}
          <p>
            Outside research, I enjoy pickup soccer and volleyball, playing piano, and bouldering.
            {!draft && ' Before focusing on theory, I also spent time in the early-stage startup ecosystem, including work at a predictive grid-management startup and in venture capital at SIG.'}
          </p>
          <div className="profile-links" aria-label="Profile and contact links">
            <a href="mailto:wig001@ucsd.edu">{draft ? 'wig001@ucsd.edu' : 'Email'}</a>
            <a href="https://scholar.google.com/citations?user=HwEGXIQAAAAJ" target="_blank" rel="noreferrer">Google Scholar</a>
            <a href="https://github.com/willdguo" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/willdguo/" target="_blank" rel="noreferrer">LinkedIn</a>
            {!draft && <span className="placeholder-link" title="A current CV has not been supplied">CV [link needed]</span>}
          </div>
        </div>
      </section>

      {!draft && <Teaching />}

      <section className="home-section" aria-labelledby="publication-heading">
        <div className="section-heading">
          <h2 id="publication-heading">Publication</h2>
          <Link to={'/research' + search}>Details →</Link>
        </div>
        <article className="home-publication">
          <span className="publication-year">{draft && paper.venue + ' '}{paper.year}</span>
          <div><h3>{paper.title}</h3><p>{draft && coauthors.length ? 'With ' + new Intl.ListFormat('en').format(coauthors) : paper.authors.join(', ')}</p>
            {!draft && <p><em>{paper.venue} {paper.year}</em></p>}
            <div className="inline-links"><a href={paper.arxiv} target="_blank" rel="noreferrer">arXiv</a><a href={paper.pdf} target="_blank" rel="noreferrer">PDF</a><a href={paper.slides} target="_blank" rel="noreferrer">Slides</a></div>
          </div>
        </article>
      </section>

      {draft && <Teaching />}

      <section className="home-section compact-section" aria-labelledby="recent-heading">
        <div className="section-heading"><h2 id="recent-heading">Recent</h2></div>
        <ul className="news-list">
          <li><time>May 2026</time><span>Presented “Robust Sequential Learning in Random Order Networks” in person at AAMAS in Cyprus.</span></li>
          <li><time>May 2026</time><span>Traveled to Saarbrücken for a research internship at the Max Planck Institute for Informatics.</span></li>
        </ul>
      </section>
    </div>
  );
}
