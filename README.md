# William Guo — personal website

Responsive research website built with React and deployed to GitHub Pages.

## Content

- Add publications in `src/data/publications.js`. Each entry supports authors, venue, year, abstract, PDF, arXiv, slides, code, and BibTeX.
- Add projects in `src/data/projects.js`.
- Add updates to `src/data/news.js` in reverse date order. The homepage shows the first three.
- Edit the bio in `src/pages/Home.js`, profile links in `src/components/Profile.js`, and courses in `src/components/Teaching.js`.

## Local development

- `npm start` starts the development server.
- The local preview compares the merged site with I1 (Cite), I2 (Filter), I3 (Gallery), and I4 (Print). Append `?compare=base` or `?compare=i1` through `?compare=i4` to either page. The normal production URL hides the controls.
- Each visit to Projects starts one to three random walks in the side margins. The probabilities are 98%, 1.98%, and 0.02%, giving a mean of 1.0202. Each walk settles after 4.5 seconds. Reduced motion disables the animation.
- New tabs are reserved for external websites and the Quartz notes. Local pages, anchored sections, and bundled documents open in the current tab.
- Home includes the bio, news, publications and teaching. Projects includes notes, course projects, software and writing. Earlier page URLs redirect to the corresponding content.
- The F4 reading guide is retained in `src/components/Section.js`. Uncomment the Trail import and element on either page to restore it, plus the sections list on Home.
- `npm test` runs the test suite.
- `npm run build` creates a production build.

## GitHub Pages

Run `npm run deploy` to build and publish the site to the `gh-pages` branch. The `homepage` field in `package.json` is configured for `https://willdguo.github.io/`. Add any new routes to `scripts/pages.js` so direct links work on GitHub Pages.
