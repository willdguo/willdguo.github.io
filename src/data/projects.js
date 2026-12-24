import multicalibPaper from '../files/Multicalib_CIS6200.pdf';
import stochasticPaper from '../files/STAT_9310_Project.pdf';

const projects = [
  {
    title: 'Online regret minimization', note: true, date: 'Apr 2025',
    course: 'STAT 9310 · Stochastic Processes',
    description: 'How does a learner making one decision at a time compare with the best fixed choice in hindsight? I explore this question using sequential Rademacher complexity.',
    link: stochasticPaper,
  },
  {
    title: 'Sequential multicalibration', note: true, date: 'Dec 2024',
    course: 'CIS 6200 · Conditional Learning',
    description: 'A forecast can be accurate overall and still miss systematically for particular groups. With Max Rubin-Toles, I studied how to keep forecasts calibrated across overlapping groups.',
    link: multicalibPaper,
  },
  {
    title: 'OHQ', kind: 'Software', date: 'Jan 2024',
    description: 'An office hours management platform built with Penn Labs.',
    link: 'https://ohq.io',
  },
  {
    title: 'Cowork', kind: 'Software', date: 'Aug 2023',
    description: 'A virtual workspace where people share their task lists with coworkers.',
    link: 'https://github.com/willdguo/Cowork',
  },
  {
    title: 'Startup deep dives', kind: 'Writing', date: 'Dec 2023',
    description: 'Profiles of technology startups I wrote for Contrary Research.',
    link: 'https://research.contrary.com/company?author=William+Guo',
  },
];

export default projects;
