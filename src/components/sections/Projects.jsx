import { projects } from '../../data/projects';
import SectionHeading from '../ui/SectionHeading';

export default function Projects() {
  return (
    <section className="section container work-section" id="work">
      <SectionHeading
        kicker="03 / SELECTED WORK"
        title={<>Projects & <span>impact.</span></>}
        description="A selection of products and platforms I've helped build. Some work is covered by employer confidentiality, so details are intentionally high-level."
      />
      <div className="project-list">
        {projects.map((project) => (
          <article className={`project-card ${project.featured ? 'featured' : ''}`} key={project.number}>
            <div className="project-top">
              <span className="project-num">{project.number} / 06</span>
              <span className="project-type">{project.type}</span>
            </div>
            <div className="project-main">
              <div>
                <h3>{project.name}</h3>
                <div className="project-period">{project.period}</div>
              </div>
              <div className="project-content">
                <p>{project.description}</p>
                <ul>{project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
                <div className="project-stack">{project.stack}</div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
