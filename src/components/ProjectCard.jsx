import React from 'react';
import { ArrowRightIcon, ArrowUpRightIcon } from './Icons';
import { ProjectPreview } from './ProjectPreview';
import './ProjectCard.css';

export function ProjectCard({ project, onSelect }) {
  const tags = project.cardTags || [];

  return (
    <article className="project-card surface-card surface-card--interactive">
      <div className="project-card__media">
        <ProjectPreview type={project.previewType} alt={project.previewAlt} />
      </div>

      <div className="project-card__body">
        <div className="project-card__meta">
          <span className="project-card__category mono-label">{project.category}</span>
          <span className={`project-card__status project-card__status--${project.statusTone}`}>
            {project.status}
          </span>
        </div>

        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__desc">{project.shortDescription}</p>
      </div>

      <div className="project-card__footer">
        <ul className="project-card__tags" aria-label={`${project.title} technologies`}>
          {tags.map((tech) => (
            <li key={tech} className="project-card__tag mono-label">
              {tech}
            </li>
          ))}
        </ul>

        {(project.liveUrl || project.sourceUrl) ? (
          <div className="project-card__links">
            {project.liveUrl ? (
              <a
                className="project-card__ext-link touch-target"
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Live Demo</span>
                <ArrowUpRightIcon size={14} />
              </a>
            ) : null}
            {project.sourceUrl ? (
              <a
                className="project-card__ext-link touch-target"
                href={project.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>GitHub</span>
                <ArrowUpRightIcon size={14} />
              </a>
            ) : null}
          </div>
        ) : null}

        <button
          type="button"
          className="project-card__action"
          onClick={() => onSelect(project)}
        >
          <span>View Project Details</span>
          <ArrowRightIcon size={16} />
        </button>
      </div>
    </article>
  );
}
