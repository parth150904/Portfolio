import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { buildSteps } from '../data/process';
import './HowIBuild.css';

export function HowIBuild() {
  return (
    <section
      id="how-i-build"
      className="section"
      tabIndex={-1}
      aria-labelledby="how-i-build-heading"
    >
      <div className="container">
        <SectionHeading
          id="how-i-build-heading"
          eyebrow="Workflow"
          title="How I Build"
          accentWord="Build"
          description="A structured, straightforward process focused on clarity, reliable engineering, and continuous refinement."
        />

        <ol className="process-grid">
          {buildSteps.map((item) => (
            <li key={item.step} className="process-card surface-card">
              <span className="process-card__step mono-label">{item.step}</span>
              <h3 className="process-card__title">{item.title}</h3>
              <p className="process-card__desc">{item.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
