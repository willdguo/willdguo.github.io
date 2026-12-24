import projects from '../data/projects';
import Title from '../components/Title';
import { SectionHeading, Trail } from '../components/Section';
import PreviewLink from '../components/PreviewLink';

const sections = [['notes', 'Course notes'], ['software', 'Software'], ['writing', 'Writing']];

function ProjectList({ items, variant }) {
  return (
    <ul className="projects">
      {items.map(project => (
        <li key={project.title}>
          <div className="project-heading">
            {variant === 'f3' && project.image ? (
              <PreviewLink href={project.link} label={project.title}>
                <img src={project.image} alt="" />
              </PreviewLink>
            ) : <a href={project.link}>{project.title}</a>}
            <span className="meta">{project.date}</span>
          </div>
          {project.course && <div className="meta">{project.course}</div>}
          <p>{project.description}</p>
        </li>
      ))}
    </ul>
  );
}

export default function Projects({ variant, replay }) {
  return (
    <>
      <Title variant={variant} replay={replay}>Projects</Title>
      {variant === 'f4' && <Trail sections={sections} />}
      {sections.map(([id, kind], index) => (
        <section key={kind} className="row" id={id}>
          <SectionHeading variant={variant} number={index + 1} id={id}>{kind}</SectionHeading>
          <ProjectList variant={variant} items={projects.filter(project => id === 'notes' ? project.note : project.kind === kind)} />
        </section>
      ))}
    </>
  );
}
