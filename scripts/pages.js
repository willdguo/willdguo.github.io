// GitHub Pages serves directory indexes on refresh, before React Router runs.
const { copyFileSync, mkdirSync } = require('node:fs');

for (const page of ['home', 'about', 'research', 'teaching', 'projects', 'notes', 'puzzles']) {
  mkdirSync('build/' + page, { recursive: true });
  copyFileSync('build/index.html', 'build/' + page + '/index.html');
}
