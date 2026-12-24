import projects from '../data/projects';
import Title from '../components/Title';
import { SectionHeading } from '../components/Section';
// import { Trail } from '../components/Section';
import PreviewLink from '../components/PreviewLink';
import NewTab from '../components/NewTab';
import { PiGithubLogo } from 'react-icons/pi';

const sections = [
  ['notes', 'Notes'],
  ['course-projects', 'Course projects'],
  ['software', 'Software'],
  ['writing', 'Writing'],
];

function ProjectList({ items }) {
  return (
    <ul className="projects">
      {items.map(project => (
        <li key={project.title}>
          <div className="project-heading">
            <PreviewLink href={project.link} label={project.title}>
              {project.image
                ? <img src={project.image} alt="" />
                : <span className="citation">{project.preview}</span>}
            </PreviewLink>
            {project.date && <span className="meta">{project.date}</span>}
          </div>
          {project.course && <div className="meta">{project.course}</div>}
          <p>{project.description}</p>
          {project.repository && (
            <div className="resources">
              <NewTab href={project.repository}><PiGithubLogo aria-hidden="true" />Quartz repository</NewTab>
            </div>
          )}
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
          <ProjectList items={projects.filter(project => project.kind === kind)} />
        </section>
      ))}
    </>
  );
}
