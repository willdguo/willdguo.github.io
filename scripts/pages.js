// GitHub Pages serves directory indexes on refresh, before React Router runs.
const { copyFileSync, mkdirSync } = require('node:fs');

for (const page of ['home', 'about', 'research', 'teaching', 'projects', 'notes', 'puzzles']) {
  mkdirSync('build/' + page, { recursive: true });
  copyFileSync('build/index.html', 'build/' + page + '/index.html');
}

// Preserve existing public bookmarks for papers no longer imported by the app.
for (const [file, suffix] of Object.entries({
  Streaming_PCA: 'a1ef19ef6e55f2fde416',
  WALDO_Poster: '0d84bf6ca6cc5f6c7435',
  sr_thesis_milestone: '0530c2327b83276c99b3',
  truth_learning: '428a5e5b0bf29516f60b',
  truth_learning_poster: 'd8ef114d972f22f3295b',
})) {
  copyFileSync('src/files/' + file + '.pdf', 'build/static/media/' + file + '.' + suffix + '.pdf');
}
