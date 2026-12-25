import React, { useRef, useState } from 'react';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectModal } from '../components/ProjectModal';
import { SectionHeading } from '../components/SectionHeading';
import { projects } from '../data/projects';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useScrollDrivenFallback } from '../hooks/useScrollDrivenFallback';
import './Projects.css';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const stackRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useScrollDrivenFallback(stackRef, prefersReduced);

  return (
    <section id="work" className="section" tabIndex={-1} aria-labelledby="work-heading">
      <div className="container">
        <SectionHeading
          id="work-heading"
          eyebrow="Featured Work"
          title="Things I've Built"
          accentWord="Built"
          description="Full-stack web applications, AI integrations, and academic builds—scroll through the stacked cards or select any project for its full case study."
        />

        <div
          ref={stackRef}
          className="projects-stack"
          data-reduced-motion={String(prefersReduced)}
        >
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="projects-stack__slot"
              data-stack-index={index}
              style={{ '--stack-index': index }}
            >
              <div className="projects-stack__frame" data-scroll-item="true">
                <ProjectCard project={project} onSelect={setSelectedProject} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
