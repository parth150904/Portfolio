import React, { useEffect, useRef } from 'react';
import { ArrowUpRightIcon, CloseIcon } from './Icons';
import { ProjectPreview } from './ProjectPreview';
import './ProjectModal.css';

export function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    if (project && !dialog.open && typeof dialog.showModal === 'function') {
      dialog.showModal();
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

  return (
    <dialog
      ref={dialogRef}
      className="project-modal"
      aria-labelledby="project-modal-title"
      closedby="any"
    >
      {project ? (
        <div className="project-modal__inner">
          <div className="project-modal__header">
            <div className="project-modal__heading-group">
              <span className="mono-label text-purple">{project.category}</span>
              <h1 id="project-modal-title" className="project-modal__title">
                {project.title}
              </h1>
            </div>
            <button
              type="button"
              className="project-modal__close"
              aria-label="Close project details"
              onClick={() => dialogRef.current?.close()}
              autoFocus
            >
              <CloseIcon />
            </button>
          </div>

          <ProjectPreview type={project.previewType} alt={project.previewAlt} />

          <div className="project-modal__status-row">
            <span className={`project-card__status project-card__status--${project.statusTone}`}>
              Status: {project.status}
            </span>
          </div>

          <p className="project-modal__summary">{project.summary}</p>

          <div className="project-modal__block">
            <h2 className="project-modal__subhead mono-label">Key Scope &amp; Architecture</h2>
            <ul className="project-modal__list">
              {project.highlights.map((item) => (
                <li key={item} className="project-modal__list-item">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="project-modal__block">
            <h2 className="project-modal__subhead mono-label">Technologies</h2>
            <ul className="project-card__tags">
              {project.technologies.map((tech) => (
                <li key={tech} className="project-card__tag mono-label">
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="project-modal__links">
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
            ) : null}

            {project.sourceUrl ? (
              <a
                className="btn btn--outline btn--sm"
                href={project.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Source Code</span>
                <ArrowUpRightIcon />
              </a>
            ) : null}

            {!project.liveUrl && !project.sourceUrl ? (
              <p className="project-modal__pending mono-label">
                Public repository &amp; live demo links will be published here once released.
              </p>
            ) : null}
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
