import React from 'react';
import './HeroScene.css';

/**
 * Lightweight static fallback for reduced-motion environments or low-power/mobile fallback mode.
 * Keeps the hero composition visually balanced with zero animation loops.
 */
export function SceneFallback({ reason = 'Static preview' }) {
  return (
    <div
      className="hero-scene hero-scene--static"
      role="img"
      aria-label="Illustration of Parth Patel's developer workstation displaying a glowing code symbol alongside Build, Innovate, and Scale status cards."
      data-scene-mode="fallback"
      data-fallback-reason={reason}
    >
      <div className="hero-scene__aura hero-scene__aura--purple" aria-hidden="true" />
      <div className="hero-scene__aura hero-scene__aura--lime" aria-hidden="true" />

      <div className="hero-fallback-card">
        <div className="hero-laptop-screen hero-laptop-screen--static">
          <div className="hero-laptop-screen__topbar">
            <span className="dot dot--lime" />
            <span className="dot dot--purple" />
            <span className="dot dot--blue" />
            <span className="hero-laptop-screen__file mono-label">app.core.js</span>
          </div>
          <div className="hero-laptop-screen__symbol" aria-hidden="true">
            <span className="code-bracket">&lt;</span>
            <span className="code-slash">/</span>
            <span className="code-bracket">&gt;</span>
          </div>
          <div className="hero-laptop-screen__bars" aria-hidden="true">
            <span className="code-bar code-bar--lime" />
            <span className="code-bar code-bar--purple" />
            <span className="code-bar code-bar--blue" />
          </div>
        </div>

        <div className="hero-fallback-pills" aria-hidden="true">
          <div className="glass-panel glass-panel--inline">
            <span className="glass-panel__tag mono-label text-lime">01 / Build</span>
            <span className="glass-panel__sub">Clean Full-Stack Apps</span>
          </div>
          <div className="glass-panel glass-panel--inline">
            <span className="glass-panel__tag mono-label text-purple">02 / Innovate</span>
            <span className="glass-panel__sub">Practical AI Systems</span>
          </div>
          <div className="glass-panel glass-panel--inline">
            <span className="glass-panel__tag mono-label text-blue">03 / Scale</span>
            <span className="glass-panel__sub">Fast &amp; Maintainable</span>
          </div>
        </div>
      </div>
    </div>
  );
}
