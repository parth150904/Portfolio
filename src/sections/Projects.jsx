import React, { useState } from 'react';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectModal } from '../components/ProjectModal';
import { SectionHeading } from '../components/SectionHeading';
import { projects } from '../data/projects';
import './Projects.css';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="work" className="section" tabIndex={-1} aria-labelledby="work-heading">
      <div className="container">
        <SectionHeading
          id="work-heading"
          eyebrow="Featured Work"
          title="Things I've Built"
          accentWord="Built"
          description="Full-stack web applications, AI integrations, and academic builds—select any project to explore its full architecture and engineering case study."
        />

        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={setSelectedProject}
            />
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
