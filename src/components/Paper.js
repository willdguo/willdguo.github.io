import { FiBookOpen, FiCode, FiFileText, FiMonitor } from 'react-icons/fi';
import { SiArxiv } from 'react-icons/si';

export default function Paper({ paper }) {
  const resources = [
    ['PDF', paper.pdf, FiFileText], ['arXiv', paper.arxiv, SiArxiv],
    [paper.slidesLabel || 'Slides', paper.slides, FiMonitor],
    ['Code', paper.code, FiCode], ['BibTeX', paper.bibtex, FiBookOpen],
  ];
  const others = paper.authors.filter(name => name !== 'William Guo');
  const url = paper.arxiv || paper.pdf;
  return (
    <article className="paper" id={paper.id}>
      <span className="venue">{paper.venue} {paper.year}</span>
      <h3>{url ? <a href={url}>{paper.title}</a> : paper.title}</h3>
      {others.length > 0 && (
        <div className="authors">With {new Intl.ListFormat('en').format(others)}</div>
      )}
      <div className="resources">
        {resources.map(([label, href, Icon]) => href && (
          <a key={label} href={href}>
            <Icon aria-hidden="true" />
            {label}
          </a>
        ))}
      </div>
    </article>
  );
}
