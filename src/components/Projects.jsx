import { useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projects } from '../data';

const INITIAL_PROJECT_COUNT = 6;

const CATEGORIES = [
  { id: 'all', label: 'All projects' },
  { id: 'ai', label: 'AI Agents', matches: /AI|LLM/ },
  { id: 'ml', label: 'Computer Vision & ML', matches: /Vision|Machine Learning|Multimodal & RAG/ },
  { id: 'backend', label: 'APIs & Backend', matches: /API|Backend|IoT/ },
  { id: 'apps', label: 'Apps & Automation', matches: /Automation|React|IoT|Web App|Game Dev|C\+\+|Python/ }
].map(({ id, label, matches }) => ({
  id,
  label,
  projects: matches ? projects.filter((project) => matches.test(project.category)) : projects
}));

const ACTION_CLASS = 'inline-flex min-h-10 items-center gap-2 rounded-lg border border-border-medium bg-surface-2 px-3 text-sm font-medium text-content-secondary transition hover:border-accent hover:text-content-primary focus-visible:ring-1 focus-visible:ring-accent';

const ProjectCard = ({ project }) => (
  <article className="flex min-w-0 flex-col rounded-2xl border border-border-subtle bg-surface-1 p-5 transition-colors hover:border-border-highlight focus-within:border-border-highlight sm:p-6">
    <p className="mb-3 text-xs font-medium text-accent-light">{project.category}</p>
    <h3 className="font-display text-xl font-bold text-content-primary">{project.title}</h3>
    <p className="mt-2.5 text-sm leading-relaxed text-content-secondary">{project.desc}</p>

    <ul aria-label="Technologies" className="mt-auto flex flex-wrap gap-1.5 pt-5">
      {project.tech.map((technology) => (
        <li key={technology} className="rounded-md border border-border-subtle bg-surface-2 px-2 py-1 text-xs text-content-muted">
          {technology}
        </li>
      ))}
    </ul>

    {(project.github || project.demo) && (
      <div className="mt-4 flex flex-wrap gap-2 border-t border-border-subtle pt-4">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className={ACTION_CLASS}
            aria-label={'View source for ' + project.title + ' on GitHub'}
          >
            <Github size={15} /> Source
          </a>
        )}
        {project.demo && (
          project.demo.startsWith('/') ? (
            <Link to={project.demo} className={ACTION_CLASS} aria-label={'Open demo for ' + project.title}>
              Open demo
            </Link>
          ) : (
            <a href={project.demo} target="_blank" rel="noreferrer" className={ACTION_CLASS} aria-label={'Open demo for ' + project.title}>
              <ExternalLink size={15} /> Live demo
            </a>
          )
        )}
      </div>
    )}
  </article>
);

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [showAll, setShowAll] = useState(false);
  const matchingProjects = CATEGORIES.find(({ id }) => id === activeCategory).projects;
  const displayedProjects = activeCategory === 'all' && !showAll
    ? matchingProjects.slice(0, INITIAL_PROJECT_COUNT)
    : matchingProjects;

  return (
    <section id="projects" tabIndex={-1} aria-labelledby="projects-heading" className="mx-auto max-w-6xl px-6 pb-16 pt-8 sm:pb-24">
      <div className="mb-6 border-b border-border-subtle pb-5">
        <h2 id="projects-heading" className="font-display text-3xl font-bold tracking-tight text-content-primary sm:text-4xl">
          Projects
        </h2>
        <p className="mt-3 max-w-xl leading-relaxed text-content-secondary">
          Explore my work across computer vision, AI agents, APIs, and web applications.
        </p>
      </div>

      <div role="group" aria-label="Filter projects" className="mb-6 flex flex-wrap gap-2">
        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category.id;
          return (
            <button
              type="button"
              key={category.id}
              aria-pressed={isActive}
              onClick={() => {
                setActiveCategory(category.id);
                setShowAll(false);
              }}
              className={'inline-flex min-h-10 items-center gap-2 rounded-xl border px-3 text-sm font-medium transition-colors ' + (
                isActive
                  ? 'border-accent bg-accent/15 text-content-primary'
                  : 'border-border-subtle bg-surface-1 text-content-secondary hover:border-border-highlight hover:text-content-primary'
              )}
            >
              {category.label}
              <span aria-hidden="true" className="rounded-full bg-surface-2 px-1.5 text-xs tabular-nums text-content-secondary">
                {category.projects.length}
              </span>
            </button>
          );
        })}
      </div>

      <p role="status" className="sr-only">
        Showing {displayedProjects.length} of {matchingProjects.length} projects
      </p>
      <div id="project-grid" className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {displayedProjects.map((project) => <ProjectCard key={project.title} project={project} />)}
      </div>

      {activeCategory === 'all' && projects.length > INITIAL_PROJECT_COUNT && (
        <div className="mt-8 text-center">
          <button
            type="button"
            aria-controls="project-grid"
            aria-expanded={showAll}
            onClick={() => setShowAll(!showAll)}
            className="rounded-xl border border-border-medium bg-surface-1 px-5 py-3 text-sm font-medium text-content-primary transition hover:border-accent hover:bg-surface-2"
          >
            {showAll ? 'Show fewer projects' : 'View all ' + projects.length + ' projects'}
          </button>
        </div>
      )}
    </section>
  );
};

export default Projects;
