export default function Paper({ paper }) {
  const resources = [
    ['PDF', paper.pdf], ['arXiv', paper.arxiv], [paper.slidesLabel || 'Slides', paper.slides],
    ['Code', paper.code], ['BibTeX', paper.bibtex],
  ];
  const others = paper.authors.filter(name => name !== 'William Guo');
  const url = paper.arxiv || paper.pdf;
  return (
    <article className="paper" id={paper.id}>
      <div className="meta">{paper.venue} {paper.year}</div>
      <h3>{url ? <a href={url}>{paper.title}</a> : paper.title}</h3>
      {others.length > 0 && <div className="authors">With {new Intl.ListFormat('en').format(others)}</div>}
      <div className="resources">
        {resources.map(([label, href]) => href && <a key={label} href={href}>{label}</a>)}
      </div>
      {(paper.abstract || paper.summary) && (
        <details>
          <summary>{paper.abstract ? 'Abstract' : 'Summary'}</summary>
          <p>{paper.abstract || paper.summary}</p>
        </details>
      )}
    </article>
  );
}
