import SiteLink from './SiteLink';

export default function Paper({ paper, full = false }) {
  const resources = [
    ['PDF', paper.pdf], ['arXiv', paper.arxiv], [paper.slidesLabel || 'Slides', paper.slides],
    ['Code', paper.code], ['BibTeX', paper.bibtex],
  ];
  const others = paper.authors.filter(name => name !== 'William Guo');
  return (
    <article className="paper">
      <div className="meta">{paper.venue} {paper.year}</div>
      <h3>{full ? paper.title : <SiteLink to="/research">{paper.title}</SiteLink>}</h3>
      <div className="authors">
        {full || !others.length ? paper.authors.join(', ') : 'With ' + new Intl.ListFormat('en').format(others)}
      </div>
      {full && paper.summary && <p>{paper.summary}</p>}
      <div className="resources">
        {resources.map(([label, href]) => href && <a key={label} href={href}>{label}</a>)}
      </div>
      {full && paper.abstract && <details><summary>Abstract</summary><p>{paper.abstract}</p></details>}
    </article>
  );
}
