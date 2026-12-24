import projects from '../data/projects';
import SiteLink from '../components/SiteLink';

function ProjectList({ items }) {
  return (
    <ul className="projects">
      {items.map(project => (
        <li key={project.title}>
          <div className="project-heading">
            <a href={project.link}>{project.title}</a>
            <span className="meta">{project.date}</span>
          </div>
          {project.course && <div className="meta">{project.course} · PDF</div>}
          <p>{project.description}</p>
        </li>
      ))}
    </ul>
  );
}

export default function Projects({ layout, notesOnly = false }) {
  const notes = projects.filter(item => item.note);
  return (
    <>
      <h1>{notesOnly ? 'Notes' : layout.separateNotes ? 'Projects' : 'Projects & notes'}</h1>
      {(notesOnly || !layout.separateNotes) &&
        <section className="row" id="notes"><h2>Course notes</h2><ProjectList items={notes} /></section>}
      {!notesOnly && <>
        {['Software', 'Writing'].map(kind => (
          <section key={kind} className="row">
            <h2>{kind}</h2>
            <ProjectList items={projects.filter(project => project.kind === kind)} />
          </section>
        ))}
        {layout.separateNotes && <p><SiteLink to="/notes">Course notes</SiteLink></p>}
      </>}
    </>
  );
}
