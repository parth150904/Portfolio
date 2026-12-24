# PHASE.md — Portfolio Development Roadmap

## Project

Parth Patel — Developer Portfolio

## Approved Design

Futuristic 3D + Premium Minimal 2D Hybrid.

- Target: 45% 3D and 55% 2D.
- Reference: uploaded portfolio design screenshot.
- Animation: smooth and subtle.
- Primary stack: React, JavaScript, and plain CSS.
- Tailwind CSS is not allowed.

## Development Strategy

Build the website in controlled phases. Complete and test each phase before moving to the next.

---

## Phase 1 — Foundation and Project Setup

**Goal:** Establish a clean and maintainable React project.

Tasks:
- [x] Inspect the existing project.
- [x] Confirm React setup and development scripts.
- [x] Organize the source folders.
- [x] Set up global CSS.
- [x] Define CSS variables for colors, spacing, and typography.
- [x] Load approved fonts.
- [x] Create the main application layout.
- [x] Confirm the application runs locally (verified via Vite build & Vitest; live preview started).

**Completion criteria:** The project structure is ready and the application runs without major errors.

## Phase 2 — Core Layout and Sections

**Goal:** Build the main portfolio structure.

Tasks:
- [x] Header and navigation (`About`, `Work`, `Stack`, `Process`, `Contact`, `Get in Touch`).
- [x] Hero text and buttons (`View Projects`, `About & Bio`).
- [x] Hero visual placeholder.
- [x] About & Interviewer Snapshot elevated directly below Hero.
- [x] Featured projects section.
- [x] Technology stack section.
- [x] How I Build section (replaces commercial Services section).
- [x] Contact section.
- [x] Footer.

**Completion criteria:** All required sections are present and navigation works.

## Phase 3 — Hero 3D Experience

**Goal:** Recreate the main visual experience from the approved reference.

Tasks:
- [x] Finalize hero composition and proportions.
- [x] Create or source the laptop visual.
- [x] Add the coding screen.
- [x] Add floating information panels.
- [x] Add geometric objects.
- [x] Apply controlled lime and purple lighting.
- [x] Add subtle floating animations.
- [x] Add responsive scaling.
- [x] Add a static fallback.
- [x] Test reduced-motion behavior (verified via Vitest + `matchMedia` mock).

**Technical decision:** Built with isolated CSS 3D transforms and inline SVG trails (`HeroScene.jsx` + `SceneFallback.jsx`), avoiding heavy WebGL/Three.js dependencies for the MVP.

**Completion criteria:** The hero looks premium, follows the reference, and works without requiring WebGL.

## Phase 4 — Projects and Content

**Goal:** Present real projects professionally.

Tasks:
- [x] Create project data structure.
- [x] Build reusable project cards.
- [x] Add QR Restaurant Ordering System (`WhatTheMenu` with live Vercel & GitHub links).
- [x] Add CarShare — AI-Powered Ride-Sharing Platform (`AI-Sharing-Platform` repo, `In Development`).
- [x] Add Smart City Web Portal (`Academic Project` with PHP/MySQL stack and GitHub repo link).
- [x] Add Smart Auction India (`In Development` Phase-1 buyer release with GitHub repo link).
- [x] Build detailed 10-section case studies in `ProjectModal.jsx` verified against project READMEs & source code.
- [x] Add bespoke architectural SVG project previews (`ProjectPreview.jsx`).
- [x] Add technology tags.
- [x] Add accurate project statuses.
- [x] Verify known project links (`WhatTheMenu` live & repo links, `AI Sharing Platform` repo link, `Smart Auction India` repo link, `Smart City Web Portal` repo link); live deployments for in-development/academic projects remain pending or unverified.

**Completion criteria:** Projects are clear, attractive, and accurately represented.

## Phase 5 — 3D Details and Interactions

**Goal:** Add restrained depth and polish throughout the interface.

Tasks:
- [x] Add subtle project card perspective.
- [x] Add hover elevation.
- [x] Add selected glass-style surfaces.
- [x] Add subtle background lighting.
- [x] Add button interactions.
- [x] Add smooth section transitions.
- [x] Check motion consistency.
- [x] Ensure the interface remains primarily 2D outside the hero.

**Completion criteria:** The portfolio achieves the intended 45% 3D / 55% 2D visual direction without unnecessary movement.

## Phase 6 — Responsive Design

**Goal:** Make the portfolio work across screen sizes.

Tasks:
- [x] Desktop layout CSS implemented.
- [x] Tablet layout CSS implemented.
- [x] Mobile layout CSS implemented.
- [x] Responsive navigation (`<dialog>` mobile drawer verified in Vitest).
- [x] Responsive hero scene CSS implemented.
- [x] Responsive project grid CSS implemented.
- [x] Touch-friendly controls (`44px` minimum targets on mobile).
- [ ] Check horizontal overflow in live browser (blocked: Chrome DevTools MCP unavailable).
- [ ] Test static fallback on mobile browser (live browser check blocked; unit test verified).

**Completion criteria:** All main sections are usable on desktop, tablet, and mobile.

## Phase 7 — SEO, Accessibility, and Visual Polish

**Goal:** Prepare the portfolio for public visitors.

Tasks:
- [x] Page title and meta description.
- [x] Social sharing metadata.
- [x] Semantic HTML.
- [x] Image alternative text.
- [x] Keyboard navigation & native `<dialog>` focus containment.
- [x] Color contrast alignment with design tokens.
- [x] Reduced-motion support.
- [x] Consistent spacing and typography.
- [x] Check broken links (zero placeholder `#` or external unverified links).
- [ ] Check browser console (blocked: Chrome DevTools MCP unavailable).

**Completion criteria:** The website is accessible, discoverable, and visually consistent.

## Phase 8 — Testing, Optimization, and Deployment

**Goal:** Release a reliable portfolio.

Tasks:
- [x] Test navigation, modal, reduced-motion, and contact/touch-target interactions in Vitest (10/10 passed).
- [x] Run ESLint static checks (0 errors, 0 warnings).
- [x] Prepare production build (`npm run build` passed).
- [ ] Test responsive layouts and console in live Chrome browser (blocked: Chrome `DevToolsActivePort` unavailable).
- [x] Add confirmed email (`patelparth15504@gmail.com`), GitHub (`parth150904`), LinkedIn (`patelparth1509`), Google Drive resume link, and `WhatTheMenu` URLs; remaining in-development project URLs pending publication.
- [ ] Deploy the portfolio.
- [ ] Verify the live website.

**Completion criteria:** The public website loads correctly and its important functionality works.

---

## Future Enhancements

These are not required for the MVP:

- AI portfolio assistant.
- Dynamic project management.
- Admin dashboard.
- CMS.
- Contact form backend.
- Analytics.
- Additional interactive 3D scenes.

Do not begin these features until the MVP is completed and tested.

## Development Rules

- Complete phases in order unless a dependency requires otherwise.
- Do not mark tasks complete without testing.
- Keep the existing approved stack.
- Do not introduce unnecessary dependencies.
- Update `MEMORY.md` after meaningful progress.
- Update architecture and design documents when a major decision changes.

## Current Progress

The React + Vite MVP has completed the Approach 1 interviewer-first refactor and full 10-section project case studies (`QR Restaurant Ordering System`, `CarShare — AI-Powered Ride-Sharing Platform`, `Smart City Web Portal`, `Smart Auction India` verified against project READMEs and source code), passing ESLint (`0` errors), Vitest (`10/10` tests), and `vite build`. Live Chrome DevTools browser verification and approval for `three` remain pending.