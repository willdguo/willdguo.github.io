# William Guo — personal website

Responsive research website built with React and deployed to GitHub Pages.

## Content

- Add publications in `src/data/publications.js`. Each entry supports authors, venue, year, abstract, PDF, arXiv, slides, code, and BibTeX.
- Add projects in `src/data/projects.js`.
- Edit mathematical puzzles in `src/data/puzzles.json` and lateral thinking puzzles in `src/data/lateral-puzzles.json`. Keep IDs unique across both tables for permalinks and browser-local progress. The middle of the math list shuffles on each visit and remains stable while filtering. Use dollar signs for inline LaTeX, asterisks for italics and backticks for code.
- For two-part math puzzles, set `follows` on Part 2 to the numeric ID of Part 1. They will shuffle together and keep their individual links and progress.
- Lateral puzzles use `statement` for the exact opening, `facts` for the host, `hints` in increasing order of specificity, `solve` for required connections, and `answer` for the ending. Copy Prompt encodes the public puzzle data locally to conceal casual spoilers. Redeploy the puzzle Worker after changing the puzzles so the two copies agree.
- Add updates to `src/data/news.js` in reverse date order. The homepage shows the first three.
- Edit the bio in `src/pages/Home.js`, profile links in `src/components/Profile.js`, and courses in `src/components/Teaching.js`.

## Local development

- Tested with Node 24.24.0. Stop the development server before running `npm ci` to prevent it writing to the cache during installation. `npm start` starts the development server.
- Each visit to Projects starts random walks in the side margins. One walk has probability 59.5%, two have 38.5%, and three have 1%. The remaining 1% is split between four or more walks, halving at each count. After 100 steps the tail retracts in sync with the growing head. Motion pauses in hidden tabs and when reduced motion is enabled.
- External websites, the Quartz notes, project PDFs and publication slides open in new tabs. Local pages and section links open in the current tab.
- Home includes the bio, news, publications and teaching. Projects includes category filters and an expandable gallery. Puzzles supports search and filtering by difficulty.
- Compare the S2 countdown variants at `/?egg=t1` through `t4`. The crosshair focuses the next target. Switching designs preserves the unlock and resets the die. In local previews with the query parameter, **Test miss** and **Test win** replay a six or a one. The die itself rolls normally.
- Click “puzzles” in the bio to pulse all three groups once, together. Press the groups of dots beside Recent News, Publications and Teaching in order, then roll below the profile icons. A one reveals the Puzzles link. Other faces reset the die for another roll. Each entry in the `faces` array in `src/components/PuzzleEgg.js` is equally likely. The Puzzles navigation tab appears only on the puzzle page.
- Open `/puzzles?set=lateral` for lateral thinking or `/puzzles` for mathematical puzzles. The sidebar filters each collection, selects a random matching puzzle, and tracks solved IDs locally.
- Select **All puzzles** to jump to the catalogue below the notebook. Each puzzle keeps its own drafts and history while the Puzzles page is open.
- The progress gauge counts both collections independently of the active filters. The outer band shows difficulty and the inner band shows collection.
- The F4 reading guide is retained in `src/components/Section.js`. Uncomment the Trail import and element on either page to restore it, plus the sections list on Home.
- `npm test` runs the test suite.
- `npm run build` creates a production build.

## Puzzle host

The static frontend calls the separate Cloudflare Worker in `worker/`. Only submitting a question or solution sends data. The request includes the puzzle ID, the message and up to four recent question and reply pairs. Hints, revealing the answer and copying the prompt work offline once the page has loaded. The Worker returns a single validated verdict and stores no conversations.

- Run `node --test worker/index.test.mjs` to test with a simulated AI binding.
- Use `npx wrangler@4.177.0 login --use-keyring` if signed out. Check the account with `npx wrangler@4.177.0 whoami`.
- Run `npx wrangler@4.177.0 deploy --config worker/wrangler.jsonc --dry-run` to check the bundle. Omit `--dry-run` to update the live Worker.
- The Worker allows the GitHub Pages origin and local ports 3000 and 3147. The public endpoint accepts up to 600 characters per move. Cloudflare throttles each IP to approximately 20 moves per minute per location. On a quota or network error, the visitor keeps the draft and can use Copy Prompt or play with a friend.

## GitHub Pages

Run `npm run deploy` to build and publish the site to the `gh-pages` branch. The `homepage` field in `package.json` is configured for `https://willdguo.github.io/`. Add any new routes to `scripts/pages.js` so direct links work on GitHub Pages.
