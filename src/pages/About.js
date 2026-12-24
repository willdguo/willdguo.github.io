import Teaching from '../components/Teaching';
import SiteLink from '../components/SiteLink';

export default function About({ layout }) {
  return (
    <>
      <h1>About</h1>
      <section className="row">
        <h2>Background</h2>
        <div>
          <p>I’m a CS PhD student at UC San Diego, advised by <a href="https://barnasaha.net/">Barna Saha</a>.
            Before starting my PhD, I earned a dual degree in computer science and statistics at the
            University of Pennsylvania.</p>
          <p>At Penn, I worked with <a href="https://sites.google.com/site/erikwaing/home?authuser=0">Erik Waingarten</a> on
            algorithms for massive datasets. During the DIMACS REU, I worked with{' '}
            <a href="https://sites.rutgers.edu/jie-gao/about/">Jie Gao</a> on how people{' '}
            <SiteLink to="/research">learn from their neighbors</SiteLink> in a social network.</p>
          <p>I spent summer 2026 at the Max Planck Institute for Informatics in Saarbrücken with{' '}
            <a href="https://sites.google.com/view/guyeven/">Guy Even</a> and{' '}
            <a href="https://danidorfman.com/">Dani Dorfman</a>.</p>
        </div>
      </section>
      <section className="row">
        <h2>Outside research</h2>
        <div>
          <p>I play pickup soccer and volleyball, play piano, and go bouldering.</p>
          <p>Before I got into theory, I interned at a startup working on power grid management and
            in venture capital at Susquehanna International Group. I also wrote{' '}
            <SiteLink to="/projects">startup profiles</SiteLink> for Contrary Research.</p>
        </div>
      </section>
      {layout.teaching === 'about' && <section className="row" id="teaching"><h2>Teaching</h2><Teaching /></section>}
    </>
  );
}
