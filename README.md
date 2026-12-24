# William Guo — personal website

Responsive research website built with React and deployed to GitHub Pages.

## Content

- Add publications in `src/data/publications.js`. Each entry supports authors, venue, year, abstract, PDF, arXiv, slides, code, and BibTeX.
- Add projects in `src/data/projects.js`.
- Add updates to `src/data/news.js` in reverse date order. The homepage shows the first three.
- Edit the bio in `src/pages/Home.js`, background in `src/pages/About.js`, and courses in `src/components/Teaching.js`.

## Local development

- `npm start` starts the development server.
- The local preview opens with a layout switcher. Use the arrow keys while focused or link directly with `?compare=c1`, `c2`, `c3`, or `c4`. The choice follows you between pages.
- All four use the round-one C styling. C1 keeps teaching on Home. C2 moves it to a separate page. C3 places it on About and splits Notes from Projects. C4 keeps a profile sidebar and gives teaching its own page.
- Set the default in `src/data/layouts.js`. The production build only shows comparison controls with a comparison URL.
- `npm test` runs the test suite.
- `npm run build` creates a production build.

## GitHub Pages

Run `npm run deploy` to build and publish the site to the `gh-pages` branch. The `homepage` field in `package.json` is configured for `https://willdguo.github.io/`. Add any new routes to `scripts/pages.js` so direct links work on GitHub Pages.
