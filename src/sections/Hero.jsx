import React, { useState } from 'react';
import { Button } from '../components/Button';
import { ArrowRightIcon, TechGlyph } from '../components/Icons';
import { profile } from '../data/profile';
import { heroTechnologies } from '../data/technologies';
import { HeroScene } from '../scenes/HeroScene';
import './Hero.css';

export function Hero() {
  const [staticMode, setStaticMode] = useState(false);

  return (
    <section id="hero" className="hero section bg-grid-surface" tabIndex={-1}>
      <div className="container hero__grid">
        <div className="hero__content reveal-in">
          <div className="hero__badge">
            <span className="hero__badge-dot" aria-hidden="true" />
            <span className="mono-label">{profile.heroBadge}</span>
          </div>

          <h1 className="hero__title">
            {profile.heroHeadline.prefix}{' '}
            <span className="text-lime">{profile.heroHeadline.highlight}</span>{' '}
            <span className="hero__title-accent">{profile.heroHeadline.suffix}</span>
          </h1>

          <p className="hero__description">{profile.heroSummary}</p>

          <div className="hero__actions">
            <Button variant="primary" size="lg" href="#work">
              <span>View Projects</span>
              <ArrowRightIcon />
            </Button>
            <Button variant="secondary" size="lg" href="#about">
              About &amp; Bio
            </Button>
          </div>

          <div className="hero__tech">
            <span className="hero__tech-label mono-label">Core Technologies</span>
            <ul className="hero__tech-list" aria-label="Primary technologies">
              {heroTechnologies.map((tech) => (
                <li key={tech.id} className="hero__tech-item" title={tech.name}>
                  <TechGlyph id={tech.id} size={18} />
                  <span>{tech.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="hero__visual">
          <HeroScene forceStatic={staticMode} />
          <div className="hero__scene-controls">
            <button
              type="button"
              className="hero__scene-toggle touch-target mono-label"
              onClick={() => setStaticMode((prev) => !prev)}
              aria-pressed={staticMode}
            >
              {staticMode ? 'Enable 3D Scene' : 'Static View'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
