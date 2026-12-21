import React, { useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { SceneFallback } from './SceneFallback';
import './HeroScene.css';

/**
 * Isolated 3D hero composition built with CSS 3D transforms and crisp inline SVG trails.
 * Automatically switches to SceneFallback when reduced motion is preferred or requested.
 */
export function HeroScene({ forceStatic = false }) {
  const prefersReducedMotion = useReducedMotion();
  const stageRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  if (prefersReducedMotion || forceStatic) {
    return (
      <SceneFallback
        reason={prefersReducedMotion ? 'prefers-reduced-motion' : 'manual-static'}
      />
    );
  }

  const handlePointerMove = (event) => {
    const el = stageRef.current;
    if (!el || event.pointerType === 'touch') return;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    // Clamp subtle parallax rotation to [-6deg, 6deg]
    setTilt({
      rx: Number((-y * 8).toFixed(2)),
      ry: Number((x * 10).toFixed(2)),
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div
      ref={stageRef}
      className="hero-scene"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      role="img"
      aria-label="3D workstation composition showing a floating laptop with a glowing code symbol, surrounded by Build, Innovate, and Scale glass panels and geometric 3D accents."
      data-scene-mode="interactive-3d"
      style={{
        '--tilt-rx': `${tilt.rx}deg`,
        '--tilt-ry': `${tilt.ry}deg`,
      }}
    >
      {/* Ambient Lime & Purple Lighting */}
      <div className="hero-scene__aura hero-scene__aura--purple" aria-hidden="true" />
      <div className="hero-scene__aura hero-scene__aura--lime" aria-hidden="true" />
      <div className="hero-scene__orbit" aria-hidden="true" />

      {/* Subtle Animated Light Trails */}
      <svg
        className="hero-scene__trails"
        viewBox="0 0 540 460"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="trail-lime" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#B8FF4D" stopOpacity="0" />
            <stop offset="50%" stopColor="#B8FF4D" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#72B8FF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="trail-purple" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#9D7CFF" stopOpacity="0" />
            <stop offset="55%" stopColor="#9D7CFF" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#B8FF4D" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          className="hero-trail hero-trail--one"
          d="M68 122 C 145 78, 200 132, 265 182 S 395 270, 470 218"
          stroke="url(#trail-lime)"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          className="hero-trail hero-trail--two"
          d="M84 352 C 168 386, 232 308, 286 254 S 405 128, 468 104"
          stroke="url(#trail-purple)"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>

      {/* 3D Perspective Stage */}
      <div className="hero-stage" aria-hidden="true">
        {/* Main Floating 3D Laptop */}
        <div className="laptop-float-wrapper">
          <div className="laptop-3d">
            <div className="laptop-lid">
              <div className="laptop-bezel">
                <span className="laptop-camera" />
                <div className="hero-laptop-screen">
                  <div className="hero-laptop-screen__topbar">
                    <span className="dot dot--lime" />
                    <span className="dot dot--purple" />
                    <span className="dot dot--blue" />
                    <span className="hero-laptop-screen__file mono-label">portfolio.jsx</span>
                  </div>

                  <div className="hero-laptop-screen__grid">
                    <div className="hero-laptop-screen__symbol">
                      <span className="code-bracket">&lt;</span>
                      <span className="code-slash">/</span>
                      <span className="code-bracket">&gt;</span>
                    </div>
                    <div className="hero-laptop-screen__bars">
                      <span className="code-bar code-bar--lime" />
                      <span className="code-bar code-bar--purple" />
                      <span className="code-bar code-bar--blue" />
                    </div>
                  </div>
                  <div className="hero-laptop-screen__sheen" />
                </div>
              </div>
              <div className="laptop-lid-edge" />
            </div>

            <div className="laptop-hinge" />

            <div className="laptop-base">
              <div className="laptop-keyboard">
                <div className="key-row" />
                <div className="key-row" />
                <div className="key-row" />
                <div className="key-row key-row--space" />
              </div>
              <div className="laptop-trackpad" />
              <div className="laptop-base-front" />
            </div>

            <div className="laptop-shadow" />
          </div>
        </div>

        {/* Floating Glassmorphic Info Panels */}
        <div className="glass-panel glass-panel--build">
          <span className="glass-panel__dot glass-panel__dot--lime" />
          <div className="glass-panel__body">
            <span className="glass-panel__title">Build</span>
            <span className="glass-panel__meta mono-label">React · Node · DB</span>
          </div>
        </div>

        <div className="glass-panel glass-panel--innovate">
          <span className="glass-panel__dot glass-panel__dot--purple" />
          <div className="glass-panel__body">
            <span className="glass-panel__title">Innovate</span>
            <span className="glass-panel__meta mono-label">AI Workflows</span>
          </div>
        </div>

        <div className="glass-panel glass-panel--scale">
          <span className="glass-panel__dot glass-panel__dot--blue" />
          <div className="glass-panel__body">
            <span className="glass-panel__title">Scale</span>
            <span className="glass-panel__meta mono-label">Clean Architecture</span>
          </div>
        </div>

        {/* Floating 3D Geometric Objects */}
        <div className="geo-cube">
          <span className="geo-cube__face geo-cube__face--front" />
          <span className="geo-cube__face geo-cube__face--back" />
          <span className="geo-cube__face geo-cube__face--right" />
          <span className="geo-cube__face geo-cube__face--left" />
          <span className="geo-cube__face geo-cube__face--top" />
          <span className="geo-cube__face geo-cube__face--bottom" />
        </div>

        <div className="geo-orb" />
        <div className="geo-ring" />
      </div>
    </div>
  );
}
