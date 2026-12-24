import { FiBookOpen, FiCode, FiDownload, FiFileText, FiMonitor } from 'react-icons/fi';
import { SiArxiv } from 'react-icons/si';
import SiteLink from './SiteLink';

function destination(href) {
  const url = new URL(href, window.location.href);
  return url.origin === window.location.origin ? 'Local PDF' : url.hostname;
}

export default function Paper({ paper, variant }) {
  const resources = [
    ['PDF', paper.pdf, FiFileText], ['arXiv', paper.arxiv, SiArxiv],
    [paper.slidesLabel || 'Slides', paper.slides, FiMonitor],
    ['Code', paper.code, FiCode],
  ];
  const others = paper.authors.filter(name => name !== 'William Guo');
  const url = paper.arxiv || paper.pdf;
  return (
    <article className="paper" id={paper.id}>
      <span className="venue">{paper.venue} {paper.year}</span>
      <h3>{url ? <SiteLink href={url}>{paper.title}</SiteLink> : paper.title}</h3>
      {others.length > 0 && (
        <div className="authors">With {new Intl.ListFormat('en').format(others)}</div>
      )}
      <div className="resources">
        {resources.map(([label, href, Icon]) => href && (
          <SiteLink key={label} href={href}>
            <Icon aria-hidden="true" />
            {label}
            <span className="destination" aria-hidden="true">{destination(href)}</span>
          </SiteLink>
        ))}
        {variant === 'i1' && paper.proceedings && (
          <SiteLink href={paper.proceedings}>
            <FiBookOpen aria-hidden="true" /> Proceedings
            <span className="destination" aria-hidden="true">{destination(paper.proceedings)}</span>
          </SiteLink>
        )}
        {variant === 'i1' && paper.bibtex && (
          <a href={paper.bibtex} download>
            <FiDownload aria-hidden="true" /> BibTeX
            <span className="destination" aria-hidden="true">Download .bib</span>
          </a>
        )}
      </div>
    </article>
  );
}
