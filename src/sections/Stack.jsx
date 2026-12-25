import React, { useMemo, useRef } from 'react';
import { TechGlyph } from '../components/Icons';
import { SectionHeading } from '../components/SectionHeading';
import { techGroups } from '../data/technologies';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useScrollDrivenFallback } from '../hooks/useScrollDrivenFallback';
import './Stack.css';

export function Stack() {
  const groupsRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useScrollDrivenFallback(groupsRef, prefersReduced);

  const marqueeItems = useMemo(() => {
    const seen = new Set();
    return techGroups
      .flatMap((group) => group.items)
      .filter((item) => {
        if (seen.has(item.id)) return false;
        seen.add(item.id);
        return true;
      });
  }, []);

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

        <div
          className="stack-marquee"
          data-reduced-motion={String(prefersReduced)}
          aria-label="Core technology strip"
        >
          <div className="stack-marquee__track">
            <ul className="stack-marquee__group">
              {marqueeItems.map((item) => (
                <li key={item.id} className="stack-marquee__pill">
                  <TechGlyph id={item.id} size={18} />
                  <span>{item.name}</span>
                </li>
              ))}
            </ul>

            <ul className="stack-marquee__group stack-marquee__clone" aria-hidden="true">
              {marqueeItems.map((item) => (
                <li key={`clone-${item.id}`} className="stack-marquee__pill">
                  <TechGlyph id={item.id} size={18} />
                  <span>{item.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div ref={groupsRef} className="stack-groups">
          {techGroups.map((group) => (
            <div key={group.id} className="stack-group surface-card" data-scroll-item="true">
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
