import React, { useEffect, useRef } from 'react';
import { ArrowUpRightIcon, CloseIcon } from './Icons';
import { ProjectPreview } from './ProjectPreview';
import './ProjectModal.css';

const TECH_GROUPS = [
  { key: 'frontend', label: 'Frontend' },
  { key: 'backend', label: 'Backend' },
  { key: 'database', label: 'Database' },
  { key: 'integrations', label: 'AI & Integrations' },
  { key: 'tools', label: 'Tools & Libraries' },
];

const FEATURE_TONE = {
  Implemented: 'lime',
  'Partially Implemented': 'blue',
  Planned: 'purple',
};

export function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);
  const bodyRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    if (project && !dialog.open && typeof dialog.showModal === 'function') {
      dialog.showModal();
      if (dialog.scrollTop) dialog.scrollTop = 0;
    } else if (!project && dialog.open && typeof dialog.close === 'function') {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };

    // Outside-click fallback when closedby="any" is unsupported
    let pressedOutside = false;
    const isOutside = (event) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    const handlePointerDown = (event) => {
      pressedOutside = isOutside(event);
    };

    const handlePointerUp = (event) => {
      if (pressedOutside && isOutside(event)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('close', handleClose);
    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);

    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, [onClose]);

  const techGroups = project?.technologies
    ? TECH_GROUPS.filter((group) => (project.technologies[group.key] || []).length > 0)
    : [];

  return (
    <dialog
      ref={dialogRef}
      className="project-modal"
      aria-labelledby="project-modal-title"
      closedby="any"
    >
      {project ? (
        <div ref={bodyRef} className="project-modal__shell">
          <div className="project-modal__topbar">
            <div className="project-modal__heading-group">
              <div className="project-modal__meta-row">
                <span className="mono-label text-purple">{project.category}</span>
                <span className={`project-card__status project-card__status--${project.statusTone}`}>
                  {project.status}
                </span>
              </div>
              <h1 id="project-modal-title" className="project-modal__title">
                {project.title}
              </h1>
              {project.subtitle ? (
                <p className="project-modal__subtitle">{project.subtitle}</p>
              ) : null}
            </div>

            <button
              type="button"
              className="project-modal__close touch-target"
              aria-label="Close project details"
              onClick={() => dialogRef.current?.close()}
              autoFocus
            >
              <CloseIcon />
            </button>
          </div>

          <div className="project-modal__content">
            {/* 1. Project Introduction */}
            <section className="case-section" aria-label="Project Introduction">
              <ProjectPreview type={project.previewType} alt={project.previewAlt} />
              <div className="case-intro-grid">
                <div className="case-card">
                  <h2 className="case-heading mono-label text-lime">01 / Overview</h2>
                  <p className="case-copy">{project.overview}</p>
                </div>
                <div className="case-card">
                  <h2 className="case-heading mono-label text-purple">Main Purpose</h2>
                  <p className="case-copy">{project.purpose}</p>
                </div>
              </div>
            </section>

            {/* 2. Problem Statement & 3. Project Objectives */}
            <section className="case-split" aria-label="Problem and Objectives">
              <div className="case-card">
                <h2 className="case-heading mono-label text-blue">02 / Problem Statement</h2>
                <p className="case-copy">{project.problem}</p>
                <p className="case-users">
                  <strong className="case-users__label">Intended Users:</strong>{' '}
                  {project.intendedUsers}
                </p>
              </div>

              <div className="case-card">
                <h2 className="case-heading mono-label text-lime">03 / Project Objectives</h2>
                <ul className="project-modal__list">
                  {project.objectives.map((goal) => (
                    <li key={goal} className="project-modal__list-item">
                      {goal}
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* 4. How It Works (Workflow) */}
            <section className="case-section" aria-label="How It Works">
              <h2 className="case-heading mono-label text-purple">04 / How It Works</h2>
              <ol className="case-workflow">
                {project.workflow.map((item) => (
                  <li key={item.step} className="case-workflow__step">
                    <div className="case-workflow__badge mono-label">{item.step}</div>
                    <div className="case-workflow__actor">{item.actor}</div>
                    <p className="case-workflow__detail">{item.detail}</p>
                  </li>
                ))}
              </ol>
            </section>

            {/* 5. Key Features */}
            <section className="case-section" aria-label="Key Features">
              <h2 className="case-heading mono-label text-lime">05 / Key Features</h2>
              <div className="case-features">
                {project.features.map((feature) => {
                  const tone = FEATURE_TONE[feature.status] || 'neutral';
                  return (
                    <article key={feature.title} className="case-feature-card">
                      <div className="case-feature-card__head">
                        <h3 className="case-feature-card__title">{feature.title}</h3>
                        <span className={`project-card__status project-card__status--${tone}`}>
                          {feature.status}
                        </span>
                      </div>
                      <p className="case-copy">{feature.description}</p>
                      <p className="case-feature-card__behavior">
                        <span className="mono-label text-blue">Technical Behavior:</span>{' '}
                        {feature.behavior}
                      </p>
                    </article>
                  );
                })}
              </div>
            </section>

            {/* 6. Technical Architecture */}
            <section className="case-section" aria-label="Technical Architecture">
              <h2 className="case-heading mono-label text-blue">06 / Technical Architecture</h2>
              <p className="case-copy">{project.architecture.description}</p>
              <div className="case-arch-grid">
                {project.architecture.layers.map((layer, index) => (
                  <div key={layer.name} className="case-arch-layer">
                    <span className="case-arch-layer__index mono-label">L{index + 1}</span>
                    <h3 className="case-arch-layer__name">{layer.name}</h3>
                    <p className="case-arch-layer__summary">{layer.summary}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 7. Technology Stack */}
            <section className="case-section" aria-label="Technology Stack">
              <h2 className="case-heading mono-label text-purple">07 / Technology Stack</h2>
              <div className="case-tech-groups">
                {techGroups.map((group) => (
                  <div key={group.key} className="case-tech-group">
                    <h3 className="case-tech-group__title mono-label">{group.label}</h3>
                    <ul className="case-tech-group__list">
                      {project.technologies[group.key].map((tech) => (
                        <li key={tech.name} className="case-tech-item">
                          <span className="case-tech-item__name">{tech.name}</span>
                          <span className="case-tech-item__role">{tech.role}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* 8. Development Challenges & 9. What I Learned */}
            <section className="case-split" aria-label="Challenges and Learnings">
              <div className="case-card">
                <h2 className="case-heading mono-label text-lime">08 / Development Challenges</h2>
                <ul className="case-challenges">
                  {project.challenges.map((entry) => (
                    <li key={entry.challenge} className="case-challenge">
                      <h3 className="case-challenge__title">{entry.challenge}</h3>
                      <p className="case-challenge__meta">
                        <strong>Why it mattered:</strong> {entry.impact}
                      </p>
                      <p className="case-challenge__meta">
                        <strong>Resolution:</strong> {entry.resolution}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="case-card">
                <h2 className="case-heading mono-label text-purple">09 / What I Learned</h2>
                <ul className="project-modal__list">
                  {project.learnings.map((lesson) => (
                    <li key={lesson} className="project-modal__list-item">
                      {lesson}
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* 10. Project Links */}
            <section className="project-modal__links" aria-label="Project Links">
              {project.sourceUrl ? (
                <a
                  className="btn btn--outline btn--sm"
                  href={project.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>GitHub Repository</span>
                  <ArrowUpRightIcon />
                </a>
              ) : null}

              {project.liveUrl ? (
                <a
                  className="btn btn--primary btn--sm"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Live Demo</span>
                  <ArrowUpRightIcon />
                </a>
              ) : (
                <span className="project-modal__pending mono-label">
                  No verified public live demo deployed
                </span>
              )}
            </section>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
