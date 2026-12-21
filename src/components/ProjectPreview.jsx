import React from 'react';
import './ProjectPreview.css';

/**
 * Bespoke vector schematic previews representing each project's architecture and UI concept.
 * Avoids fabricated screenshots while giving each project card a distinct visual identity.
 */
export function ProjectPreview({ type, alt }) {
  return (
    <div className={`project-preview project-preview--${type}`} role="img" aria-label={alt}>
      {type === 'qr-ordering' ? (
        <svg viewBox="0 0 360 210" fill="none" className="project-preview__svg">
          <rect width="360" height="210" fill="#101218" />
          <rect x="22" y="24" width="128" height="162" rx="14" fill="#161923" stroke="#2B3040" />
          <rect x="38" y="42" width="52" height="52" rx="8" fill="#0B0D12" stroke="#B8FF4D" strokeOpacity="0.6" />
          <path d="M48 52h12v12H48zm20 0h12v12H68zM48 72h12v12H48zm22 4h8v8h-8z" fill="#B8FF4D" />
          <rect x="38" y="108" width="96" height="10" rx="5" fill="#F2F3F5" fillOpacity="0.85" />
          <rect x="38" y="126" width="72" height="7" rx="3.5" fill="#9297A1" fillOpacity="0.5" />
          <rect x="38" y="148" width="96" height="22" rx="11" fill="#B8FF4D" />

          <rect x="170" y="24" width="168" height="162" rx="14" fill="#161923" stroke="#2B3040" />
          <rect x="186" y="42" width="84" height="9" rx="4.5" fill="#9D7CFF" />
          <rect x="186" y="66" width="136" height="28" rx="8" fill="#0D0F15" stroke="#252831" />
          <circle cx="202" cy="80" r="5" fill="#8FF58B" />
          <rect x="216" y="76" width="74" height="8" rx="4" fill="#F2F3F5" fillOpacity="0.7" />
          <rect x="186" y="104" width="136" height="28" rx="8" fill="#0D0F15" stroke="#252831" />
          <circle cx="202" cy="118" r="5" fill="#B8FF4D" />
          <rect x="216" y="114" width="88" height="8" rx="4" fill="#F2F3F5" fillOpacity="0.7" />
          <rect x="186" y="142" width="136" height="28" rx="8" fill="#0D0F15" stroke="#252831" />
          <circle cx="202" cy="156" r="5" fill="#72B8FF" />
          <rect x="216" y="152" width="64" height="8" rx="4" fill="#F2F3F5" fillOpacity="0.7" />
        </svg>
      ) : null}

      {type === 'ai-sharing' ? (
        <svg viewBox="0 0 360 210" fill="none" className="project-preview__svg">
          <rect width="360" height="210" fill="#101218" />
          <rect x="24" y="24" width="312" height="32" rx="10" fill="#161923" stroke="#2B3040" />
          <rect x="38" y="36" width="70" height="8" rx="4" fill="#9D7CFF" />
          <rect x="220" y="34" width="46" height="12" rx="6" fill="#252831" />
          <rect x="274" y="34" width="46" height="12" rx="6" fill="#B8FF4D" fillOpacity="0.28" />

          <rect x="24" y="70" width="148" height="116" rx="12" fill="#161923" stroke="#9D7CFF" strokeOpacity="0.45" />
          <path d="m46 92 4 9 9 4-9 4-4 9-4-9-9-4 9-4 4-9Z" fill="#9D7CFF" />
          <rect x="66" y="95" width="78" height="8" rx="4" fill="#F2F3F5" fillOpacity="0.82" />
          <rect x="40" y="120" width="116" height="7" rx="3.5" fill="#9297A1" fillOpacity="0.5" />
          <rect x="40" y="135" width="96" height="7" rx="3.5" fill="#9297A1" fillOpacity="0.4" />
          <rect x="40" y="156" width="52" height="14" rx="7" fill="#B8FF4D" fillOpacity="0.2" />

          <rect x="188" y="70" width="148" height="116" rx="12" fill="#161923" stroke="#2B3040" />
          <circle cx="210" cy="99" r="9" fill="#72B8FF" fillOpacity="0.28" stroke="#72B8FF" />
          <rect x="228" y="95" width="84" height="8" rx="4" fill="#F2F3F5" fillOpacity="0.82" />
          <rect x="204" y="120" width="114" height="7" rx="3.5" fill="#9297A1" fillOpacity="0.5" />
          <rect x="204" y="135" width="86" height="7" rx="3.5" fill="#9297A1" fillOpacity="0.4" />
          <rect x="204" y="156" width="60" height="14" rx="7" fill="#9D7CFF" fillOpacity="0.22" />
        </svg>
      ) : null}

      {type === 'ai-voiceover' ? (
        <svg viewBox="0 0 360 210" fill="none" className="project-preview__svg">
          <rect width="360" height="210" fill="#101218" />
          <rect x="24" y="24" width="312" height="82" rx="12" fill="#161923" stroke="#2B3040" />
          <rect x="40" y="42" width="112" height="8" rx="4" fill="#72B8FF" />
          <rect x="40" y="60" width="268" height="7" rx="3.5" fill="#F2F3F5" fillOpacity="0.65" />
          <rect x="40" y="76" width="220" height="7" rx="3.5" fill="#9297A1" fillOpacity="0.45" />

          <rect x="24" y="120" width="312" height="66" rx="12" fill="#161923" stroke="#72B8FF" strokeOpacity="0.42" />
          <circle cx="52" cy="153" r="14" fill="#B8FF4D" />
          <path d="M48 147v12l10-6-10-6Z" fill="#090A0D" />
          <g fill="#72B8FF">
            <rect x="82" y="142" width="5" height="22" rx="2.5" />
            <rect x="93" y="135" width="5" height="36" rx="2.5" fill="#B8FF4D" />
            <rect x="104" y="144" width="5" height="18" rx="2.5" />
            <rect x="115" y="132" width="5" height="42" rx="2.5" fill="#9D7CFF" />
            <rect x="126" y="139" width="5" height="28" rx="2.5" />
            <rect x="137" y="146" width="5" height="14" rx="2.5" />
            <rect x="148" y="136" width="5" height="34" rx="2.5" fill="#B8FF4D" />
            <rect x="159" y="142" width="5" height="22" rx="2.5" />
            <rect x="170" y="134" width="5" height="38" rx="2.5" />
            <rect x="181" y="145" width="5" height="16" rx="2.5" fill="#9D7CFF" />
            <rect x="192" y="138" width="5" height="30" rx="2.5" />
            <rect x="203" y="142" width="5" height="22" rx="2.5" />
            <rect x="214" y="146" width="5" height="14" rx="2.5" />
          </g>
          <rect x="238" y="143" width="78" height="20" rx="10" fill="#0D0F15" stroke="#252831" />
        </svg>
      ) : null}

      {type === 'smart-auction' ? (
        <svg viewBox="0 0 360 210" fill="none" className="project-preview__svg">
          <rect width="360" height="210" fill="#101218" />
          <rect x="24" y="24" width="312" height="32" rx="10" fill="#161923" stroke="#2B3040" />
          <rect x="38" y="36" width="96" height="8" rx="4" fill="#72B8FF" />
          <rect x="252" y="33" width="68" height="14" rx="7" fill="#B8FF4D" fillOpacity="0.22" />

          <rect x="24" y="70" width="186" height="116" rx="12" fill="#161923" stroke="#72B8FF" strokeOpacity="0.45" />
          <rect x="40" y="86" width="154" height="46" rx="8" fill="#0D0F15" stroke="#252831" />
          <path d="M98 118l16-18 14 14 12-10 18 14H98Z" fill="#72B8FF" fillOpacity="0.45" />
          <rect x="40" y="144" width="96" height="9" rx="4.5" fill="#F2F3F5" fillOpacity="0.82" />
          <rect x="40" y="160" width="66" height="12" rx="6" fill="#B8FF4D" />

          <rect x="224" y="70" width="112" height="116" rx="12" fill="#161923" stroke="#2B3040" />
          <rect x="238" y="86" width="84" height="8" rx="4" fill="#9D7CFF" />
          <rect x="238" y="106" width="84" height="20" rx="6" fill="#0D0F15" stroke="#252831" />
          <rect x="238" y="132" width="84" height="20" rx="6" fill="#0D0F15" stroke="#252831" />
          <rect x="238" y="160" width="84" height="14" rx="7" fill="#72B8FF" fillOpacity="0.28" />
        </svg>
      ) : null}

      {type === 'portfolio-builder' ? (
        <svg viewBox="0 0 360 210" fill="none" className="project-preview__svg">
          <rect width="360" height="210" fill="#101218" />
          <rect x="24" y="24" width="94" height="162" rx="12" fill="#161923" stroke="#2B3040" />
          <rect x="38" y="42" width="66" height="10" rx="5" fill="#B8FF4D" fillOpacity="0.8" />
          <rect x="38" y="64" width="66" height="22" rx="6" fill="#0D0F15" stroke="#252831" />
          <rect x="38" y="94" width="66" height="22" rx="6" fill="#0D0F15" stroke="#9D7CFF" strokeOpacity="0.5" />
          <rect x="38" y="124" width="66" height="22" rx="6" fill="#0D0F15" stroke="#252831" />

          <rect x="132" y="24" width="204" height="162" rx="12" fill="#161923" stroke="#2B3040" />
          <rect x="148" y="40" width="172" height="44" rx="8" fill="#0D0F15" stroke="#252831" />
          <rect x="160" y="52" width="72" height="8" rx="4" fill="#F2F3F5" fillOpacity="0.8" />
          <rect x="160" y="66" width="44" height="6" rx="3" fill="#B8FF4D" />
          <rect x="148" y="96" width="80" height="72" rx="8" fill="#0D0F15" stroke="#252831" />
          <rect x="240" y="96" width="80" height="72" rx="8" fill="#0D0F15" stroke="#252831" />
        </svg>
      ) : null}
    </div>
  );
}
