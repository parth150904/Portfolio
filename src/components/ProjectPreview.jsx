import React from 'react';
import './ProjectPreview.css';

/**
 * Bespoke vector architectural previews representing each project's structure.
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

      {type === 'carshare' ? (
        <svg viewBox="0 0 360 210" fill="none" className="project-preview__svg">
          <rect width="360" height="210" fill="#101218" />
          <rect x="24" y="24" width="194" height="162" rx="12" fill="#161923" stroke="#2B3040" />
          <path d="M48 148 C 88 122, 114 78, 186 58" stroke="#B8FF4D" strokeWidth="2.5" strokeDasharray="5 4" />
          <circle cx="48" cy="148" r="6" fill="#B8FF4D" />
          <circle cx="118" cy="96" r="5" fill="#72B8FF" />
          <circle cx="186" cy="58" r="6" fill="#9D7CFF" />
          <rect x="38" y="158" width="164" height="16" rx="8" fill="#0D0F15" stroke="#252831" />

          <rect x="230" y="24" width="106" height="86" rx="12" fill="#161923" stroke="#9D7CFF" strokeOpacity="0.5" />
          <path d="m252 44 3 7 7 3-7 3-3 7-3-7-7-3 7-3 3-7Z" fill="#9D7CFF" />
          <rect x="268" y="48" width="54" height="7" rx="3.5" fill="#F2F3F5" fillOpacity="0.82" />
          <rect x="244" y="70" width="78" height="6" rx="3" fill="#9297A1" fillOpacity="0.5" />
          <rect x="244" y="84" width="58" height="12" rx="6" fill="#B8FF4D" fillOpacity="0.25" />

          <rect x="230" y="122" width="106" height="64" rx="12" fill="#161923" stroke="#B8FF4D" strokeOpacity="0.45" />
          <rect x="244" y="136" width="66" height="7" rx="3.5" fill="#B8FF4D" />
          <rect x="244" y="152" width="78" height="6" rx="3" fill="#F2F3F5" fillOpacity="0.68" />
          <rect x="244" y="164" width="54" height="6" rx="3" fill="#9297A1" fillOpacity="0.45" />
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

      {type === 'smart-city' ? (
        <svg viewBox="0 0 360 210" fill="none" className="project-preview__svg">
          <rect width="360" height="210" fill="#101218" />
          <rect x="24" y="24" width="194" height="162" rx="12" fill="#161923" stroke="#2B3040" />
          <rect x="38" y="38" width="92" height="9" rx="4.5" fill="#72B8FF" />
          <rect x="38" y="58" width="78" height="48" rx="8" fill="#0D0F15" stroke="#252831" />
          <rect x="48" y="70" width="44" height="7" rx="3.5" fill="#B8FF4D" />
          <rect x="48" y="84" width="56" height="6" rx="3" fill="#9297A1" fillOpacity="0.55" />
          <rect x="124" y="58" width="80" height="48" rx="8" fill="#0D0F15" stroke="#252831" />
          <rect x="134" y="70" width="48" height="7" rx="3.5" fill="#9D7CFF" />
          <rect x="134" y="84" width="58" height="6" rx="3" fill="#9297A1" fillOpacity="0.55" />
          <rect x="38" y="116" width="166" height="24" rx="7" fill="#0D0F15" stroke="#252831" />
          <circle cx="52" cy="128" r="4" fill="#8FF58B" />
          <rect x="64" y="124" width="96" height="7" rx="3.5" fill="#F2F3F5" fillOpacity="0.72" />
          <rect x="38" y="148" width="166" height="24" rx="7" fill="#0D0F15" stroke="#252831" />
          <circle cx="52" cy="160" r="4" fill="#72B8FF" />
          <rect x="64" y="156" width="82" height="7" rx="3.5" fill="#F2F3F5" fillOpacity="0.72" />

          <rect x="230" y="24" width="106" height="162" rx="12" fill="#161923" stroke="#9D7CFF" strokeOpacity="0.45" />
          <rect x="244" y="40" width="62" height="8" rx="4" fill="#B8FF4D" />
          <rect x="244" y="60" width="78" height="24" rx="6" fill="#0D0F15" stroke="#252831" />
          <rect x="244" y="92" width="78" height="24" rx="6" fill="#0D0F15" stroke="#252831" />
          <rect x="244" y="124" width="78" height="24" rx="6" fill="#0D0F15" stroke="#252831" />
          <rect x="244" y="158" width="78" height="14" rx="7" fill="#9D7CFF" fillOpacity="0.28" />
        </svg>
      ) : null}
    </div>
  );
}
