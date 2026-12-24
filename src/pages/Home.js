import { Portrait, Profiles } from '../components/Profile';
import Title from '../components/Title';
import { SectionHeading, Trail } from '../components/Section';
import Paper from '../components/Paper';
import Teaching from '../components/Teaching';
import news from '../data/news';
import publications from '../data/publications';

const dateFormat = new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });

const sections = [['news', 'Recent News'], ['publications', 'Publications'], ['teaching', 'Teaching']];

function News({ variant }) {
  return (
    <section className="row news" id="news">
      <SectionHeading variant={variant} number={1} id="news">Recent News</SectionHeading>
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
        <a href="https://barnasaha.net/">Barna Saha</a>. I study randomized and approximation algorithms.</p>
      <p>How much time or memory can we save if we allow a small error? I’m especially interested
        in this question for streams of data and high-dimensional problems.</p>
      <p>I studied computer science and statistics at Penn, where I worked with{' '}
        <a href="https://sites.google.com/site/erikwaing/home?authuser=0">Erik Waingarten</a> on
        algorithms for massive datasets. My earlier work involved stochastic processes and
        learning in networks with <a href="https://sites.rutgers.edu/jie-gao/about/">Jie Gao</a> at DIMACS.</p>
      <p>Outside research, I enjoy pickup soccer and volleyball, piano, and bouldering.</p>
    </div>
  );
}

export default function Home({ variant, replay }) {
  return (
    <div className="home">
      <div className="profile">
        <Title variant={variant} replay={replay}>William Guo</Title>
        <div className="print"><Portrait /></div>
        <Profiles variant={variant} />
        {variant === 'f4' && <Trail sections={sections} />}
      </div>
      <div className="home-content">
        <Bio />
        <News variant={variant} />
        <section className="row" id="publications">
          <SectionHeading variant={variant} number={2} id="publications">Publications</SectionHeading>
          {publications.map(paper => <Paper key={paper.id} paper={paper} variant={variant} />)}
        </section>
        <section className="row" id="teaching">
          <SectionHeading variant={variant} number={3} id="teaching">Teaching</SectionHeading>
          <Teaching />
        </section>
      </div>
    </div>
  );
}
