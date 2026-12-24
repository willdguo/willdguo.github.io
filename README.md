# William Guo — personal website

Responsive research website built with React and deployed to GitHub Pages.

## Content

- Add publications in `src/data/publications.js`. Each entry supports authors, venue, year, abstract, PDF, arXiv, slides, code, and BibTeX.
- Add projects in `src/data/projects.js`.
- Edit puzzles in `src/data/puzzles.json`. IDs stay fixed for permalinks. The middle of the list shuffles on each visit and remains stable while filtering. Use dollar signs for inline LaTeX, asterisks for italics and backticks for code. The lateral puzzles are kept separately in `src/data/lateral-puzzles.json` with their import and inclusion commented out in `Puzzles.js`.
- Add updates to `src/data/news.js` in reverse date order. The homepage shows the first three.
- Edit the bio in `src/pages/Home.js`, profile links in `src/components/Profile.js`, and courses in `src/components/Teaching.js`.

## Local development

- `npm start` starts the development server.
- Each visit to Projects starts one to three random walks in the side margins. The probabilities are 98%, 1.98%, and 0.02%, giving a mean of 1.0202. Each path retains the last 100 steps and keeps moving. Motion pauses in hidden tabs and stops for reduced motion.
- External websites, the Quartz notes and project PDFs open in new tabs. Local pages, section links and publication slides open in the current tab.
- Home includes the bio, news, publications and teaching. Projects includes category filters and an expandable gallery. Puzzles supports search and filtering by category and difficulty.
- The F4 reading guide is retained in `src/components/Section.js`. Uncomment the Trail import and element on either page to restore it, plus the sections list on Home.
- `npm test` runs the test suite.
- `npm run build` creates a production build.

## GitHub Pages

Run `npm run deploy` to build and publish the site to the `gh-pages` branch. The `homepage` field in `package.json` is configured for `https://willdguo.github.io/`. Add any new routes to `scripts/pages.js` so direct links work on GitHub Pages.
