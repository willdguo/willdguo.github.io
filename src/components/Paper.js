import { FiBookOpen, FiCode, FiFileText, FiMonitor } from 'react-icons/fi';
import { SiArxiv } from 'react-icons/si';
import NewTab from './NewTab';
import PreviewLink from './PreviewLink';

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
      <h3>{url ? (
        <PreviewLink href={url} label={paper.title}>
          <span className="citation">{paper.authors.join(', ')}. “{paper.title}.” <i>{paper.venue}</i>, {paper.year}.</span>
        </PreviewLink>
      ) : paper.title}</h3>
      {others.length > 0 && (
        <div className="authors">With {new Intl.ListFormat('en').format(others)}</div>
      )}
      <div className="resources">
        {resources.map(([label, href, Icon]) => href && (
          <NewTab key={label} href={href}>
            <Icon aria-hidden="true" />
            {label}
          </NewTab>
        ))}
      </div>
    </article>
  );
}
