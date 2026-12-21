import React from 'react';

export function BrandMark({ className = '' }) {
  return (
    <svg
      className={className}
      width="32"
      height="32"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="16" fill="#14151D" />
      <rect x="1.5" y="1.5" width="61" height="61" rx="14.5" stroke="#252831" strokeWidth="2" />
      <path
        d="M16 44V20h10.5c5.2 0 8.5 3 8.5 7.7 0 4.8-3.3 7.8-8.5 7.8H22V44h-6Zm6-13.5h4c2.1 0 3.3-1 3.3-2.8 0-1.7-1.2-2.7-3.3-2.7h-4v5.5Z"
        fill="#F2F3F5"
      />
      <path
        d="M36 44V20h10.5c5.2 0 8.5 3 8.5 7.7 0 4.8-3.3 7.8-8.5 7.8H42V44h-6Zm6-13.5h4c2.1 0 3.3-1 3.3-2.8 0-1.7-1.2-2.7-3.3-2.7h-4v5.5Z"
        fill="#B8FF4D"
      />
    </svg>
  );
}

export function ArrowUpRightIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M5.5 14.5 14.5 5.5M7.5 5.5h7v7"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowRightIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M4.5 10h11M11 5.5l4.5 4.5-4.5 4.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MenuIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 7h16M4 12h16M4 17h10"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CloseIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6 6l12 12M18 6 6 18"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function TechGlyph({ id, size = 20 }) {
  switch (id) {
    case 'react':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#72B8FF" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#72B8FF" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke="#72B8FF"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke="#72B8FF"
            strokeWidth="1.4"
          />
        </svg>
      );
    case 'javascript':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4" stroke="#B8FF4D" strokeWidth="1.5" />
          <path
            d="M10.5 10.5v4.3c0 1.2-.7 1.9-1.9 1.9-.7 0-1.2-.2-1.6-.6M16.8 11.4c-.4-.6-1-.9-1.8-.9-1 0-1.7.5-1.7 1.3 0 .9.7 1.2 1.8 1.6 1.2.4 2 .9 2 2.1 0 1.2-1 2-2.4 2-1.2 0-2.1-.5-2.6-1.3"
            stroke="#B8FF4D"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'nodejs':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 2.8 19.8 7.3v9.4L12 21.2l-7.8-4.5V7.3L12 2.8Z"
            stroke="#8FF58B"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 14.5V9.5l5 5V9.5"
            stroke="#8FF58B"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'mongodb':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 3.2c2.8 3.2 4.6 6.3 4.6 9.8 0 3.2-1.9 5.9-4.6 7.4-2.7-1.5-4.6-4.2-4.6-7.4 0-3.5 1.8-6.6 4.6-9.8Z"
            stroke="#8FF58B"
            strokeWidth="1.5"
          />
          <path d="M12 10.5v10.3" stroke="#8FF58B" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'css3':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4.5 4h15l-1.4 13.6L12 20l-6.1-2.4L4.5 4Z"
            stroke="#72B8FF"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M8.2 8.5h7.6l-.4 3.5H9.5m5.6 0-.4 3.5-2.7.9-2.7-.9-.2-1.5"
            stroke="#72B8FF"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'ai-apis':
    case 'prompts':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z"
            stroke="#9D7CFF"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="18.5" cy="17.5" r="1.5" fill="#B8FF4D" />
        </svg>
      );
    case 'html5':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M4.5 4h15l-1.4 13.6L12 20l-6.1-2.4L4.5 4Z"
            stroke="#B8FF4D"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 8.5h7m-7 0 .3 3.3h6.4l-.4 3.7-2.8.9-2.8-.9"
            stroke="#B8FF4D"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'express':
    case 'rest':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M7 8 3.5 12 7 16M17 8l3.5 4L17 16M13.5 6l-3 12"
            stroke="#9D7CFF"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'git':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="7" cy="6.5" r="2" stroke="#F2F3F5" strokeWidth="1.5" />
          <circle cx="7" cy="17.5" r="2" stroke="#F2F3F5" strokeWidth="1.5" />
          <circle cx="17" cy="10.5" r="2" stroke="#B8FF4D" strokeWidth="1.5" />
          <path
            d="M7 8.5v7M7 8.5c0 2.5 2.5 2 8 2"
            stroke="#F2F3F5"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="4" stroke="#72B8FF" strokeWidth="1.5" />
          <path d="M9 12h6M12 9v6" stroke="#B8FF4D" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
  }
}
