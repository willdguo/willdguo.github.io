import { Portrait, Profiles } from '../components/Profile';
import Title from '../components/Title';
import { SectionHeading } from '../components/Section';
import SiteLink from '../components/SiteLink';
// import { Trail } from '../components/Section';
import Paper from '../components/Paper';
import Teaching from '../components/Teaching';
import { DiceEgg, PuzzleEgg, useDividerSequence } from '../components/PuzzleEgg';
import news from '../data/news';
import publications from '../data/publications';

const dateFormat = new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });

// const sections = [['news', 'Recent News'], ['publications', 'Publications'], ['teaching', 'Teaching']];

function News({ egg, marker }) {
  return (
    <section className="row news" id="news">
      <SectionHeading number={1} id="news" marker={marker}>Recent News</SectionHeading>
      <ul>
        {news.slice(0, 3).map(({ month, before, link, to, text }, i) => (
          <li key={month + text}>
            {egg === 'y2' && i === 1 && <PuzzleEgg variant="y2" />}
            <time dateTime={month}>{dateFormat.format(new Date(month))}</time>
            <div>{before}{link && <SiteLink href={to}>{link}</SiteLink>}{text}</div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Bio({ egg }) {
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
        Outside of research, I enjoy bouldering, pickup soccer, and playing the piano{egg === 'y1' ? <PuzzleEgg variant="y1">.</PuzzleEgg> : '.'}</p>
    </div>
  );
}

export default function Home({ egg }) {
  const marker = useDividerSequence(egg === 'y3');
  return (
    <div className="home">
      <div className="profile">
        <Title>William Guo</Title>
        <Portrait />
        <div className="profile-contacts">
          <Profiles />
          {(egg === 'x2' || egg === 'y4') && <DiceEgg key={egg} variant={egg} />}
        </div>
        {/* F4, for longer pages: <Trail sections={sections} /> */}
      </div>
      <div className="home-content">
        <Bio egg={egg} />
        <News egg={egg} marker={marker(3)} />
        <section className="row" id="publications">
          <SectionHeading number={2} id="publications" marker={marker(1)}>Publications</SectionHeading>
          {publications.map(paper => <Paper key={paper.id} paper={paper} />)}
        </section>
        <section className="row" id="teaching">
          <SectionHeading number={3} id="teaching" marker={marker(2)}>Teaching</SectionHeading>
          <Teaching />
        </section>
      </div>
    </div>
  );
}
