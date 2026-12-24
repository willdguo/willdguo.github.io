import { FiCode, FiFileText, FiMonitor } from 'react-icons/fi';
import { SiArxiv } from 'react-icons/si';
import SiteLink from './SiteLink';

function destination(href) {
  const url = new URL(href, window.location.href);
  return url.origin === window.location.origin ? 'Local PDF' : url.hostname;
}

export default function Paper({ paper }) {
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
          <SiteLink key={label} href={href} openInNewTab={href === paper.slides}>
            <Icon aria-hidden="true" />
            {label}
            <span className="destination" aria-hidden="true">{destination(href)}</span>
          </SiteLink>
        ))}
      </div>
    </article>
  );
}
