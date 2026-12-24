import { useRef, useState } from 'react';
import { FiMaximize2, FiX } from 'react-icons/fi';
import projects from '../data/projects';
import Title from '../components/Title';
import { SectionHeading } from '../components/Section';
// import { Trail } from '../components/Section';
import PreviewLink from '../components/PreviewLink';
import SiteLink from '../components/SiteLink';

const sections = [
  ['notes', 'Notes'],
  ['course-projects', 'Course projects'],
  ['software', 'Software'],
  ['writing', 'Writing'],
];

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
          <SiteLink href={project.link}>{project.title}</SiteLink>
          <button type="button" onClick={() => dialog.current.close()} aria-label="Close image">
            <FiX aria-hidden="true" />
          </button>
        </div>
        <img src={project.image} alt={project.title} loading="lazy" />
      </dialog>
    </>
  );
}

function ProjectList({ items, gallery }) {
  return (
    <ul className="projects">
      {items.map(project => (
        <li key={project.title} className={gallery && project.image ? 'with-image' : undefined}>
          <div className="project-heading">
            <div className="project-title">
              {project.image && !gallery
                ? <PreviewLink href={project.link} label={project.title} image={project.image} />
                : <SiteLink href={project.link}>{project.title}</SiteLink>}
            </div>
            {project.date && <span className="meta">{project.date}</span>}
          </div>
          {project.course && <div className="meta">{project.course}</div>}
          <p>{project.description}</p>
          {gallery && project.image && <GalleryImage project={project} />}
        </li>
      ))}
    </ul>
  );
}

export default function Projects({ variant, replay }) {
  const [filter, setFilter] = useState('');
  const filtering = variant === 'i2';
  return (
    <>
      <Title variant={variant} replay={replay}>Projects</Title>
      {/* F4, for longer pages: <Trail sections={sections} /> */}
      {filtering && (
        <div className="filters" role="group" aria-label="Filter projects">
          {[['', 'All'], ...sections].map(([id, label]) => (
            <button type="button" key={id} aria-pressed={filter === id} onClick={() => setFilter(id)}>
              {label}
            </button>
          ))}
        </div>
      )}
      {sections.map(([id, kind], index) => (
        <section key={id} className="row" id={id} hidden={filtering && !!filter && filter !== id}>
          <SectionHeading number={index + 1} id={id}>{kind}</SectionHeading>
          <ProjectList gallery={variant === 'i3'} items={projects.filter(project => project.kind === kind)} />
        </section>
      ))}
    </>
  );
}
