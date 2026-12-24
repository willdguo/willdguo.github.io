import { useRef, useState } from 'react';
import { FiFileText, FiMaximize2, FiX } from 'react-icons/fi';
import { PiGithubLogo } from 'react-icons/pi';
import projects from '../data/projects';
import Title from '../components/Title';
import { SectionHeading } from '../components/Section';
// import { Trail } from '../components/Section';
import SiteLink from '../components/SiteLink';

const sections = [
  ['ai-findings', 'AI Findings'],
  ['notes', 'Notes'],
  ['course-projects', 'Course projects'],
  ['software', 'Software'],
  ['writing', 'Writing'],
];

function ProjectLink({ project }) {
  return (
    <SiteLink href={project.link} openInNewTab={/\.pdf$/i.test(project.link)}>
      {project.title}
    </SiteLink>
  );
}

function GalleryImage({ project }) {
  const dialog = useRef(null);
  return (
    <>
      <button className="thumbnail" type="button" onClick={() => dialog.current.showModal()}
        aria-label={'Enlarge ' + project.title} aria-haspopup="dialog">
        <img src={project.image} alt="" loading="lazy" />
        <FiMaximize2 aria-hidden="true" />
      </button>
      <dialog ref={dialog} aria-label={project.title} onClick={event => {
        if (event.target === event.currentTarget) dialog.current.close();
      }}>
        <div className="gallery-heading">
          <ProjectLink project={project} />
          <button type="button" onClick={() => dialog.current.close()} aria-label="Close image">
            <FiX aria-hidden="true" />
          </button>
        </div>
        <img src={project.image} alt={project.imageAlt || project.title} loading="lazy" />
      </dialog>
    </>
  );
}

function ProjectList({ items }) {
  return (
    <ul className="projects">
      {items.map(project => (
        <li key={project.title} className={project.image ? 'with-image' : undefined}>
          <div className="project-heading">
            <div className="project-title">
              <ProjectLink project={project} />
            </div>
            {project.date && <span className="meta">{project.date}</span>}
          </div>
          {project.course && <div className="meta">{project.course}</div>}
          <p>{project.description}</p>
          {project.github && (
            <div className="resources">
              <SiteLink href={project.github}>
                <PiGithubLogo aria-hidden="true" /> GitHub
                <span className="destination" aria-hidden="true">github.com</span>
              </SiteLink>
              <SiteLink href={project.link} openInNewTab>
                <FiFileText aria-hidden="true" /> PDF
                <span className="destination" aria-hidden="true">Full paper</span>
              </SiteLink>
            </div>
          )}
          {project.image && <GalleryImage project={project} />}
        </li>
      ))}
    </ul>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('');
  return (
    <>
      <Title>Projects</Title>
      {/* F4, for longer pages: <Trail sections={sections} /> */}
      <div className="filters" role="group" aria-label="Filter projects">
        {[['', 'All'], ...sections].map(([id, label]) => (
          <button type="button" key={id} aria-pressed={filter === id} onClick={() => setFilter(id)}>
            {label}
          </button>
        ))}
      </div>
      {sections.map(([id, kind], index) => (
        <section key={id} className="row" id={id} hidden={!!filter && filter !== id}>
          <SectionHeading number={index + 1} id={id}>{kind}</SectionHeading>
          <ProjectList items={projects.filter(project => project.kind === kind)} />
        </section>
      ))}
    </>
  );
}
