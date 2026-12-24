import projects from '../data/projects';
import Title from '../components/Title';
import { SectionHeading } from '../components/Section';
// import { Trail } from '../components/Section';
import PreviewLink from '../components/PreviewLink';
import SiteLink from '../components/SiteLink';
import Copy from '../components/Copy';

const sections = [
  ['notes', 'Notes'],
  ['course-projects', 'Course projects'],
  ['software', 'Software'],
  ['writing', 'Writing'],
];

function ProjectList({ items, variant }) {
  return (
    <ul className="projects">
      {items.map(project => (
        <li key={project.title}>
          <div className="project-heading">
            <div className="project-title">
              {project.image ? (
                <PreviewLink href={project.link} label={project.title}>
                  <img src={project.image} alt="" />
                </PreviewLink>
              ) : <SiteLink href={project.link}>{project.title}</SiteLink>}
              {variant === 'h3' && <Copy label={'Copy link to ' + project.title}
                value={new URL(project.link, window.location.href).href} />}
            </div>
            {project.date && <span className="meta">{project.date}</span>}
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
      {/* F4, for longer pages: <Trail sections={sections} /> */}
      {sections.map(([id, kind], index) => (
        <section key={id} className="row" id={id}>
          <SectionHeading number={index + 1} id={id}>{kind}</SectionHeading>
          <ProjectList variant={variant} items={projects.filter(project => project.kind === kind)} />
        </section>
      ))}
    </>
  );
}
