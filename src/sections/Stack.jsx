import React from 'react';
import { TechGlyph } from '../components/Icons';
import { SectionHeading } from '../components/SectionHeading';
import { techGroups } from '../data/technologies';
import './Stack.css';

export function Stack() {
  return (
    <section id="stack" className="section section--alt" tabIndex={-1} aria-labelledby="stack-heading">
      <div className="container">
        <SectionHeading
          id="stack-heading"
          eyebrow="Technology Stack"
          title="Tools I Build With"
          accentWord="Build"
          description="Practical technologies across frontend engineering, backend APIs, databases, and AI application workflows."
        />

        <div className="stack-groups">
          {techGroups.map((group) => (
            <div key={group.id} className="stack-group surface-card">
              <div className="stack-group__header">
                <h3 className="stack-group__title">{group.title}</h3>
                <p className="stack-group__desc">{group.description}</p>
              </div>

              <ul className="stack-items">
                {group.items.map((item) => (
                  <li key={item.id} className="stack-item">
                    <span className="stack-item__icon">
                      <TechGlyph id={item.id} size={22} />
                    </span>
                    <span className="stack-item__info">
                      <span className="stack-item__name">{item.name}</span>
                      <span className="stack-item__label mono-label">{item.label}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
