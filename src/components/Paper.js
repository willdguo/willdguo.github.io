import { useContext } from 'react';
import { FiBookOpen, FiCode, FiExternalLink, FiFileText, FiMonitor } from 'react-icons/fi';
import { DetailContext } from '../details';

export default function Paper({ paper }) {
  const { citation } = useContext(DetailContext);
  const resources = [
    ['PDF', paper.pdf, FiFileText], ['arXiv', paper.arxiv, FiExternalLink],
    [paper.slidesLabel || 'Slides', paper.slides, FiMonitor],
    ['Code', paper.code, FiCode], ['BibTeX', paper.bibtex, FiBookOpen],
  ];
  const others = paper.authors.filter(name => name !== 'William Guo');
  const url = paper.arxiv || paper.pdf;
  const venue = <span className="venue">{paper.venue} {paper.year}</span>;
  return (
    <article className="paper" id={paper.id}>
      {citation !== 'byline' && venue}
      <h3>{url ? <a href={url}>{paper.title}</a> : paper.title}</h3>
      {citation === 'byline' ? (
        <div className="authors">{paper.authors.join(', ')} · {venue}</div>
      ) : others.length > 0 && (
        <div className="authors">With {new Intl.ListFormat('en').format(others)}</div>
      )}
      <div className="resources">
        {resources.map(([label, href, Icon]) => href && (
          <a key={label} href={href}>
            {citation === 'inline' && <Icon aria-hidden="true" />}
            {label}
          </a>
        ))}
      </div>
    </article>
  );
}
