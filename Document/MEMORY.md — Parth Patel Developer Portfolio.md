# MEMORY.md — Parth Patel Portfolio Project State

## 1. Project Identity

**Project:** Parth Patel — Developer Portfolio

**Purpose:** A professional personal portfolio for recruiters, hiring managers, potential freelance clients, and developers.

**Positioning:** Full-Stack Developer and AI Application Builder.

## 2. Approved Design Direction

**Design:** Futuristic 3D + Premium Minimal 2D Hybrid.

The uploaded portfolio screenshot is the primary visual reference.

### Visual balance
- Target approximately 45% 3D.
- Target approximately 55% 2D.
- Dark premium interface.
- Lime and purple accents.
- Large, modern typography.
- Floating laptop hero scene.
- Glass-style floating information panels.
- Premium project cards with subtle depth.

### Animation
- Smooth and subtle.
- Gentle floating effects.
- Controlled parallax.
- Subtle hover elevation.
- No excessive movement or visual clutter.

### Responsive behavior
- Full visual experience on desktop.
- Reduced scene complexity on tablet.
- Lightweight 3D or static fallback on mobile.
- Respect reduced-motion preferences.

## 3. Design Tokens

| Token | Value |
|---|---|
| Main background | `#090A0D` |
| Secondary background | `#101217` |
| Card background | `#14151D` |
| Main text | `#F2F3F5` |
| Muted text | `#9297A1` |
| Border | `#252831` |
| Lime | `#B8FF4D` |
| Purple | `#9D7CFF` |
| Blue | `#72B8FF` |
| Success | `#8FF58B` |

Fonts:
- Manrope.
- DM Mono.

## 4. Technical Decisions

- React.
- JavaScript.
- HTML5.
- CSS3.
- Plain CSS, not Tailwind.
- Frontend-first static MVP.
- No backend or database required for the initial version.
- Keep dependencies minimal.
- Prefer CSS 3D and optimized assets where possible.
- Introduce a WebGL library only if justified and documented.
- The hero scene must have a fallback.
- The rest of the portfolio must remain usable if 3D rendering is unavailable.

## 5. Main Website Sections

1. Header and navigation (`About`, `Work`, `Stack`, `Process`, `Contact` + `Get in Touch`).
2. Hero with 3D laptop visual.
3. About & Interviewer Snapshot (elevated directly below Hero).
4. Featured projects (`QR Restaurant Ordering System` / WhatTheMenu, `CarShare — AI-Powered Ride-Sharing Platform`, `Smart City Web Portal`, `Smart Auction India`).
5. Technology stack.
6. How I Build (`#how-i-build` — replaces commercial Services section).
7. Contact (one-click Copy Email, verified links, Quick Inquiry Note).
8. Footer.

## 6. Project Content

Priority projects:

### QR Restaurant Ordering System (WhatTheMenu)
Live project hosted at `https://whats-on-the-menu.vercel.app/` with source code at `https://github.com/codifires/WhatTheMenu`.

### CarShare — AI-Powered Ride-Sharing Platform
A peer-to-peer ride-sharing and carpooling web application (PHP, MySQL, Leaflet.js, Google Gemini function calling & fare estimation, PHPMailer) hosted at `https://github.com/parth150904/AI-Sharing-Platform` (`In Development` — planned security & transaction hardening documented).

### Smart Auction India
A full-stack online auction platform in `c:\SAI\` (`In Development`, Phase-1 buyer-only release with Express 5, Mongoose 8, Socket.IO bidding, ₹100 Razorpay EMD holds, and admin portal; seller self-service & Phase-2 buyer KYC intentionally gated at 403), repository at `https://github.com/parth150904/SAI`.

### Smart City Web Portal
An academic full-stack PHP and MySQL web portal for Smart City Kalol, Gujarat, with source repository at `https://github.com/parth150904/smart_city`. Identify clearly as an academic/learning project without claiming production readiness.

## 7. Documentation Files

The project documentation set:

- `PRD.md` — product goals and requirements.
- `DESIGN.md` — visual design and UI guidelines.
- `ARCHITECTURE.md` — technical architecture and folder structure.
- `RULES.md` — development and quality rules.
- `PHASE.md` — implementation roadmap.
- `MEMORY.md` — project decisions and progress.
- `docs/project-reference/README.md` & `PROJECT_INDEX.md` — internal reference index and unmodified original `README.md` files for `what-the-menu`, `ai-sharing-platform` (`CarShare`), `smart-city`, and `smart-auction-india`.
- `docs/deployment/` — `README.md`, `HOSTING_PLAN.md`, `DEPLOYMENT_STATUS.md`, `ENVIRONMENT_VARIABLES.md`, and `DEMO_GUIDE.md` covering free-tier hosting, env placeholders, security gates, and demo scripts.

Keep these documents aligned when project requirements or implementation decisions change.

## 8. Development Roadmap

1. Foundation and project setup.
2. Core layout and sections.
3. Hero 3D experience.
4. Projects and content.
5. 3D details and interactions.
6. Responsive design.
7. SEO, accessibility, and visual polish.
8. Testing, optimization, and deployment.

## 9. Current Project Status

### Documentation
- [x] Approved hybrid 3D design direction documented.
- [x] Design specification updated.
- [x] Product requirements updated.
- [x] Architecture updated.
- [x] Development rules updated.
- [x] Development roadmap updated.
- [x] Project memory updated.

### Implementation
- [x] Inspect current application files (fresh workspace with docs only; scaffolded React + Vite project).
- [x] Verify existing project structure (`src/`, `public/`, `package.json`, `vite.config.js`).
- [x] Confirm current implementation phase (MVP implemented; Phase 8 live browser QA & deployment remaining).
- [x] Centralize personal bio, Silver Oak University education, strengths, location, and verified links in `src/data/profile.js`.
- [x] Upgrade About section to be interviewer-ready with `InfoPanel` snapshot and project statuses.
- [x] Add verified WhatTheMenu links (`whats-on-the-menu.vercel.app`, `github.com/codifires/WhatTheMenu`) and Smart Auction India project entry.
- [x] Implement approved design (45% CSS 3D hero / 55% clean 2D interface, `#090A0D` / `#B8FF4D` / `#9D7CFF`).
- [ ] Evaluate and obtain user approval before installing `three` / React Three Fiber for scroll-driven WebGL 3D.
- [ ] Test responsive behavior in live browser (unit tests passed; Chrome DevTools MCP blocked by missing `DevToolsActivePort`).
- [x] Verified Email (`patelparth15504@gmail.com`), GitHub (`https://github.com/parth150904`), LinkedIn (`https://www.linkedin.com/in/patelparth1509/`), and Google Drive Resume direct-download link stored in `src/data/profile.js`.
- [x] Removed unbuilt `AI Voiceover Concept` and added `Smart City Web Portal` (`Academic Project`, PHP/MySQL stack, `https://github.com/parth150904/smart_city`).
- [x] Created `docs/project-reference/` with `README.md`, `PROJECT_INDEX.md`, and verbatim copies of all 4 project `README.md` files (`what-the-menu`, `ai-sharing-platform` = `CarShare`, `smart-city`, `smart-auction-india`) plus updated `agent/skills/SKILL.md` reading order.
- [x] Built detailed 10-section technical case studies in `src/data/projects.js` and `ProjectModal.jsx`, corrected CarShare identity (`CarShare — AI-Powered Ride-Sharing Platform`), and verified source code across all 4 repositories (`c:\SAI\` + shallow temp clones of `WhatTheMenu`, `CarShare`, `smart_city`).
- [x] Created `vercel.json` and `docs/deployment/` (`README.md`, `HOSTING_PLAN.md`, `DEPLOYMENT_STATUS.md`, `ENVIRONMENT_VARIABLES.md`, `DEMO_GUIDE.md`) with verified free-tier hosting plans and security prerequisites; live hosting actions remain blocked on provider account logins/dashboard setup and Smart City / CarShare security fixes.
- [x] Added CarShare Railway live URL (`https://ai-sharing-platform-production-ebdf3029.up.railway.app/`) to `liveUrl` in `src/data/projects.js` (`ai-sharing-platform`), while keeping status as `In Development` due to planned SQL hardening; `HTTP 200 OK` serves a Railway edge Cloudflare Turnstile browser check (`429` occurs on non-browser HTTP clients).
- [x] Applied user-approved stack-wise scroll animations (`src/hooks/useScrollDrivenFallback.js`, `src/sections/Projects.jsx`, `src/sections/Projects.css`, `src/sections/Stack.jsx`, `src/sections/Stack.css`): sticky stacked project cards in `#work` with CSS `timeline-scope`/`view()` recede scale and `IntersectionObserver` fallback, plus pause-on-hover tech marquee and scroll-driven pillar reveals in `#stack` (all gated by `prefers-reduced-motion`).

**Verified Checks:**
- `npm run lint` (`eslint src`): PASS (0 errors, 0 warnings).
- `npm test` (`vitest run`): PASS (12/12 tests passed in `src/test/App.test.jsx`).
- `npm run build` (`vite build`): PASS (`dist/` built cleanly).
- 3D Decision: Current implementation uses isolated CSS 3D + SVG trails in `src/scenes/HeroScene.jsx` with `src/scenes/SceneFallback.jsx`. Upgrading to scroll-driven PBR WebGL 3D via `three` requires user approval before installation.

**Important:** Documentation updates do not mean the website implementation is complete. Verify the actual source code before changing implementation progress.

## 10. Important Development Instructions

- Use the uploaded reference as the visual direction.
- Do not turn every section into a 3D scene.
- Keep approximately 45% 3D and 55% 2D.
- Keep the hero as the main 3D focus.
- Preserve the no-Tailwind rule.
- Avoid unnecessary dependencies.
- Keep the website fast and responsive.
- Do not invent experience, testimonials, client work, project results, or links.
- Test AI-generated code before marking tasks complete.
- Update this file after meaningful implementation progress.

## 11. Final Product Goal

Create a premium, modern, responsive developer portfolio that makes a strong first impression through its 3D hero while presenting projects, skills, and contact information clearly.

The portfolio should feel like a polished digital product, not a heavy 3D demonstration.