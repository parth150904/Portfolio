import React from 'react';
import './InfoPanel.css';

/**
 * Reusable structured card container used across profile, interviewer snapshot, and status panels.
 */
export function InfoPanel({ title, accent = 'lime', children, className = '' }) {
  return (
    <div className={`info-panel surface-card ${className}`.trim()}>
      {title ? <h3 className={`info-panel__title mono-label text-${accent}`}>{title}</h3> : null}
      {children}
    </div>
  );
}
