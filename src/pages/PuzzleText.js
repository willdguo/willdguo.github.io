import { memo } from 'react';
import { renderToString } from 'katex';

// Only the site's bundled LaTeX is typeset. All other text stays in React.
const inline = /(\$[^$\n]+\$|\*[^*\n]+\*|`[^`\n]+`)/g;
function format(text) {
  return text.split(inline).map((part, i) => {
    if (i % 2 === 0) return part;
    const value = part.slice(1, -1);
    if (part.startsWith('*')) return <em key={i}>{value}</em>;
    if (part.startsWith('`')) return <code key={i}>{value}</code>;
    const html = renderToString(value, { output: 'mathml', trust: false });
    return <span key={i} dangerouslySetInnerHTML={{ __html: html }} />;
  });
}

export default memo(function PuzzleText({ text }) {
  return text.split('\n\n').map((paragraph, i) => <p key={i}>{format(paragraph)}</p>);
});
