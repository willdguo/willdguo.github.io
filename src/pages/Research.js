import publications from '../data/publications';
import Paper from '../components/Paper';
import SiteLink from '../components/SiteLink';

export default function Research({ layout }) {
  return (
    <>
      <h1>Research</h1>
      <section className="row">
        <h2>Interests</h2>
        <div>
          <p>I study randomized and approximation algorithms. I’m interested in when a little
            randomness can make an algorithm faster, and how to prove that its answer will be close
            to the best possible one.</p>
          <p>For example, if a dataset arrives one item at a time and is too large to store,
            which information should we keep? What can we still estimate from that summary?</p>
          <p>My earlier work involved stochastic processes, including learning in networks.
            I’ve also written <SiteLink to={layout.separateNotes ? '/notes' : '/projects'}>notes on online learning</SiteLink>.</p>
        </div>
      </section>
      <section className="row" id="publications">
        <h2>Publications</h2>
        <div>{publications.map(paper => <Paper key={paper.id} paper={paper} full />)}</div>
      </section>
    </>
  );
}
