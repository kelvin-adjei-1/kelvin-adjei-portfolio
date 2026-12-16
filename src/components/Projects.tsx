import { contact, projects } from '../data/portfolio';

const Projects = () => (
  <section id="projects" className="section-padding bg-primary-50/50 dark:bg-dark-950" aria-labelledby="projects-heading">
    <div className="container-custom max-w-6xl">
      <div className="section-heading">
        <p className="section-kicker">Selected work</p>
        <h2 id="projects-heading">Ideas, engineered into reality.</h2>
        <p>Exploring practical AI, thoughtful product experiences, and the systems that bring them to life.</p>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((project, index) => (
          <article key={project.title} className={`portfolio-card project-card flex flex-col ${project.featured ? 'project-card-featured' : ''}`}>
            <div className="mb-6 flex items-center justify-between gap-4">
              <span className="category-label">{project.category}</span>
              <span className="font-mono text-xs font-semibold tracking-widest text-primary-500/70 dark:text-primary-300/60" aria-hidden="true">0{index + 1}</span>
            </div>
            <h3 className="text-2xl font-bold tracking-tight text-secondary-900 dark:text-white">{project.title}</h3>
            <p className="mt-4 leading-relaxed text-secondary-700 dark:text-secondary-300">{project.description}</p>
            <p className="mt-3 leading-relaxed text-secondary-600 dark:text-secondary-400">{project.details}</p>
            {project.technologies && (
              <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
                {project.technologies.map((technology) => <li key={technology} className="skill-tag">{technology}</li>)}
              </ul>
            )}
            {(project.status || project.link) && (
              <div className="mt-auto pt-6">
                {project.status && <p className="font-mono text-xs text-secondary-600 dark:text-secondary-400">{project.status}</p>}
                {project.link && (
                  <div className={`flex flex-wrap gap-x-6 gap-y-3 ${project.status ? 'mt-4' : ''}`}>
                    <a className="text-link" href={project.link} target="_blank" rel="noopener noreferrer">{project.linkLabel} <span aria-hidden="true">↗</span></a>
                    {project.secondaryLink && <a className="text-link" href={project.secondaryLink} target="_blank" rel="noopener noreferrer">{project.secondaryLabel} <span aria-hidden="true">↗</span></a>}
                  </div>
                )}
              </div>
            )}
          </article>
        ))}
      </div>
      <p className="mt-8 text-secondary-600 dark:text-secondary-400">Have a look at the project details, then explore more of my work on <a className="text-link" href={contact.github} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>.</p>
    </div>
  </section>
);

export default Projects;
