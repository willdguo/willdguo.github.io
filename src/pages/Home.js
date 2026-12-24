import { Portrait, Profiles } from '../components/Profile';
import Paper from '../components/Paper';
import Teaching from '../components/Teaching';
import news from '../data/news';
import publications from '../data/publications';

const dateFormat = new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });

function News() {
  return (
    <section className="row news" id="news">
      <h2>Recent News</h2>
      <ul>
        {news.slice(0, 3).map(({ month, before, link, to, text }) => (
          <li key={month + text}>
            <time dateTime={month}>{dateFormat.format(new Date(month))}</time>
            <div>{before}{link && <a href={to}>{link}</a>}{text}</div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Bio() {
  return (
    <div className="bio">
      <p>I’m a first-year CS PhD student at UC San Diego, advised by{' '}
        <a href="https://barnasaha.net/">Barna Saha</a>. I study <span className="topic">randomized and approximation algorithms</span>.</p>
      <p><span className="question">How much time or memory can we save if we allow a small error?</span> I’m especially interested
        in this question for streams of data and high-dimensional problems.</p>
      <p>I studied computer science and statistics at Penn, where I worked with{' '}
        <a href="https://sites.google.com/site/erikwaing/home?authuser=0">Erik Waingarten</a> on
        algorithms for massive datasets. My earlier work involved stochastic processes and
        learning in networks with <a href="https://sites.rutgers.edu/jie-gao/about/">Jie Gao</a> at DIMACS.</p>
      <p>Outside research, I enjoy pickup soccer and volleyball, piano, and bouldering.</p>
    </div>
  );
}

export default function Home() {
  return (
    <div className="home">
      <div className="profile">
        <h1>William Guo</h1>
        <Portrait />
        <Profiles />
      </div>
      <div className="home-content">
        <Bio />
        <News />
        <section className="row" id="publications">
          <h2>Publications</h2>
          {publications.map(paper => <Paper key={paper.id} paper={paper} />)}
        </section>
        <section className="row" id="teaching">
          <h2>Teaching</h2>
          <Teaching />
        </section>
      </div>
    </div>
  );
}
