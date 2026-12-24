# William Guo — personal website

Responsive research website built with React and deployed to GitHub Pages.

## Content

- Add publications in `src/data/publications.js`. Each entry supports authors, venue, year, abstract, PDF, arXiv, slides, code, and BibTeX.
- Add projects in `src/data/projects.js`.
- Edit mathematical puzzles in `src/data/puzzles.json` and lateral thinking puzzles in `src/data/lateral-puzzles.json`. Keep IDs unique across both tables for permalinks and browser-local progress. The middle of the math list shuffles on each visit and remains stable while filtering. Use dollar signs for inline LaTeX, asterisks for italics and backticks for code.
- Lateral puzzles use `statement` for the exact opening, `facts` for the host, `hints` in increasing order of specificity, `solve` for required connections, and `answer` for the ending. Copy Prompt encodes these private fields separately in the browser to conceal casual spoilers. The host data is public and no chat service is contacted.
- Add updates to `src/data/news.js` in reverse date order. The homepage shows the first three.
- Edit the bio in `src/pages/Home.js`, profile links in `src/components/Profile.js`, and courses in `src/components/Teaching.js`.

## Local development

- `npm start` starts the development server.
- Each visit to Projects starts random walks in the side margins. One walk has probability 59.5%, two have 38.5%, and three have 1%. The remaining 1% is split between four or more walks, halving at each count. After 100 steps the tail retracts in sync with the growing head. Motion pauses in hidden tabs and when reduced motion is enabled.
- External websites, the Quartz notes, project PDFs and publication slides open in new tabs. Local pages and section links open in the current tab.
- Home includes the bio, news, publications and teaching. Projects includes category filters and an expandable gallery. Puzzles supports search and filtering by difficulty.
- Open `/puzzles?set=lateral` for lateral thinking or `/puzzles` for mathematical puzzles. The sidebar filters each collection, selects a random matching puzzle, and tracks solved IDs locally.
- Compare the four lateral layouts at `/puzzles?set=lateral&chat=c1` through `c4`. The switcher keeps drafts and history for each puzzle while the player is open. Practice replies come from `src/pages/previewHost.js`. They cover a small set of sample questions and solution keywords. No messages leave the browser.
- The progress gauge counts both collections independently of the active filters. The outer band shows difficulty and the inner band shows collection.
- The F4 reading guide is retained in `src/components/Section.js`. Uncomment the Trail import and element on either page to restore it, plus the sections list on Home.
- `npm test` runs the test suite.
- `npm run build` creates a production build.

## GitHub Pages

Run `npm run deploy` to build and publish the site to the `gh-pages` branch. The `homepage` field in `package.json` is configured for `https://willdguo.github.io/`. Add any new routes to `scripts/pages.js` so direct links work on GitHub Pages.
