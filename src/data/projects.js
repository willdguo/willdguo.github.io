import levinePaper from '../files/Levine-Hat-Game.pdf';
import levinePage from '../images/levine-first-page.png';
import multicalibPaper from '../files/Multicalib_CIS6200.pdf';
import stochasticPaper from '../files/STAT_9310_Project.pdf';
import stochasticImage from '../images/stat9310_thumb.png';
import calibrationImage from '../images/multicalib_thumb.png';
import complexityImage from '../images/complexity_balancer.png';
import ohqImage from '../images/ohq.png';
import coworkImage from '../images/cowork2.png';

const projects = [
  {
    title: 'Levine Hat Problem', kind: 'AI Findings', date: 'Dec 2026',
    description: "AI-assisted proof of optimality for Levine's 2-player Hat Problem.",
    link: levinePaper,
    github: 'https://github.com/willdguo/levine_hat_problem',
    image: levinePage,
    imageAlt: "First page of The value of Levine’s two-player hat problem by William Guo, Jonathan Pei and Vincent Zhang",
  },
  {
    title: 'NETS 4120 · Algorithmic Game Theory', kind: 'Notes', date: 'April 2024',
    description: 'Lecture notes on algorithmic game theory.',
    link: 'https://willdguo.github.io/quartz/NETS-4120-Lecture-Notes',
  },
  {
    title: 'Online regret minimization', kind: 'Course projects', date: 'Apr 2025',
    course: 'STAT 9310 · Stochastic Processes',
    description: 'A derivation of the exponential weights algorithm using sequential Rademacher complexity.',
    link: stochasticPaper, image: stochasticImage,
  },
  {
    title: 'Sequential multicalibration', kind: 'Course projects', date: 'Dec 2024',
    course: 'CIS 6200 · Conditional Learning',
    description: 'An efficient algorithm keeps online forecasts close to calibrated across overlapping groups.',
    link: multicalibPaper, image: calibrationImage,
  },
  {
    title: 'Matrix Mult. Runtime Balancer', kind: 'Software', date: 'Oct 2026',
    description: "Updated version of van Den Brand's complexity balancer.",
    link: '/tools/complexity.html', image: complexityImage,
  },
  {
    title: 'OHQ', kind: 'Software', date: 'Jan 2024',
    description: "Penn's office hours management platform built with Penn Labs.",
    link: 'https://ohq.io', image: ohqImage,
  },
  {
    title: 'Cowork', kind: 'Software', date: 'Aug 2023',
    description: 'A platform for coworking online.',
    link: 'https://github.com/willdguo/Cowork', image: coworkImage,
  },
  {
    title: 'Startup deep dives', kind: 'Writing', date: 'Dec 2023',
    description: 'Research memos of frontier tech startups I wrote for Contrary Research.',
    link: 'https://research.contrary.com/company?author=William+Guo',
  },
];

export default projects;
