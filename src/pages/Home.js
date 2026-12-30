import { Portrait, Profiles } from '../components/Profile';
import Title from '../components/Title';
import { SectionHeading } from '../components/Section';
import SiteLink from '../components/SiteLink';
// import { Trail } from '../components/Section';
import Paper from '../components/Paper';
import Teaching from '../components/Teaching';
import { PuzzleEgg } from '../components/PuzzleEgg';
import news from '../data/news';
import publications from '../data/publications';

const dateFormat = new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });

// const sections = [['news', 'Recent News'], ['publications', 'Publications'], ['teaching', 'Teaching']];

function News() {
  return (
    <section className="row news" id="news">
      <SectionHeading number={1} id="news">Recent News</SectionHeading>
      <ul>
        {news.slice(0, 3).map(({ month, before, link, to, text }) => (
          <li key={month + text}>
            <time dateTime={month}>{dateFormat.format(new Date(month))}</time>
            <div>{before}{link && <SiteLink href={to}>{link}</SiteLink>}{text}</div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Bio() {
  return (
    <div className="bio">
      <p>Hi! I'm William, a first year PhD student at UCSD advised by{' '}
        <SiteLink href="https://barnasaha.net/">Barna Saha</SiteLink>. I'm broadly interested in theoretical computer science.
        Previously, I completed a dual degree in computer science and statistics at Penn, and was fortunate enough to work with{' '}
        <SiteLink href="https://sites.google.com/site/erikwaing/home?authuser=0">Erik Waingarten</SiteLink>,{' '}
        <SiteLink href="https://sites.rutgers.edu/jie-gao/about/">Jie Gao</SiteLink>,{' '}
        <SiteLink href="https://sites.google.com/view/guyeven/">Guy Even</SiteLink>, &amp;{' '}
        <SiteLink href="https://danidorfman.com/">Dani Dorfman</SiteLink>.</p>
      <p>Before discovering TCS, I was quite invested in the early-stage tech startup space.
        Outside of research, I enjoy bouldering, pickup soccer, and playing the piano.</p>
    </div>
  );
}

export default function Home({ egg }) {
  return (
    <div className="home">
      <div className="profile">
        <Title>William Guo</Title>
        <Portrait />
        <div className="profile-contacts">
          <Profiles />
          {egg === 'x2' && <PuzzleEgg variant="x2" />}
        </div>
        {/* F4, for longer pages: <Trail sections={sections} /> */}
      </div>
      <div className="home-content">
        <Bio />
        <News />
        <section className="row" id="publications">
          <SectionHeading number={2} id="publications">Publications</SectionHeading>
          {publications.map(paper => <Paper key={paper.id} paper={paper} />)}
        </section>
        <section className="row" id="teaching">
          <SectionHeading number={3} id="teaching">Teaching</SectionHeading>
          <Teaching yearEgg={egg === 'x3' && <PuzzleEgg variant="x3" />} />
        </section>
        {egg === 'x4' && <PuzzleEgg variant="x4" />}
      </div>
    </div>
  );
}
