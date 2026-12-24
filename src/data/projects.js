import multicalibPaper from '../files/Multicalib_CIS6200.pdf';
import stochasticPaper from '../files/STAT_9310_Project.pdf';
import stochasticImage from '../images/stat9310_thumb.png';
import calibrationImage from '../images/multicalib_thumb.png';
import ohqImage from '../images/ohq.png';
import coworkImage from '../images/cowork2.png';
import contraryImage from '../images/contraryresearch.png';

const projects = [
  {
    title: 'NETS 4120 · Algorithmic Game Theory', kind: 'Notes',
    description: 'My lecture notes on equilibria, no-regret learning, matching, and auction design.',
    preview: 'Selected lectures include congestion games, the price of anarchy, stable matchings, and posted prices.',
    link: 'https://willdguo.github.io/quartz/NETS-4120-Lecture-Notes',
    repository: 'https://github.com/willdguo/quartz',
  },
  {
    title: 'Online regret minimization', kind: 'Course projects', date: 'Apr 2025',
    course: 'STAT 9310 · Stochastic Processes',
    description: 'How does a learner making one decision at a time compare with the best fixed choice in hindsight? I explore this question using sequential Rademacher complexity.',
    link: stochasticPaper, image: stochasticImage,
  },
  {
    title: 'Sequential multicalibration', kind: 'Course projects', date: 'Dec 2024',
    course: 'CIS 6200 · Conditional Learning',
    description: 'A forecast can be accurate overall and still miss systematically for particular groups. With Max Rubin-Toles, I studied how to keep forecasts calibrated across overlapping groups.',
    link: multicalibPaper, image: calibrationImage,
  },
  {
    title: 'OHQ', kind: 'Software', date: 'Jan 2024',
    description: 'An office hours management platform built with Penn Labs.',
    link: 'https://ohq.io', image: ohqImage,
  },
  {
    title: 'Cowork', kind: 'Software', date: 'Aug 2023',
    description: 'A virtual workspace where people share their task lists with coworkers.',
    link: 'https://github.com/willdguo/Cowork', image: coworkImage,
  },
  {
    title: 'Startup deep dives', kind: 'Writing', date: 'Dec 2023',
    description: 'Profiles of technology startups I wrote for Contrary Research.',
    link: 'https://research.contrary.com/company?author=William+Guo', image: contraryImage,
  },
];

export default projects;
