# Interviewer-First Developer Portfolio (Approach 1) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reposition Parth Patel's portfolio from a freelance/services pitch into an interviewer-first developer portfolio by removing `Services`, elevating `About` directly below `Hero`, reframing `Header`/`Hero`/`Contact` copy for hiring managers, and syncing project documentation.

**Architecture:** Keep the existing React + Vite + plain CSS architecture and centralized `src/data/profile.js` single source of truth. Replace `src/data/services.js` + `src/sections/Services.jsx` with a focused `src/data/process.js` module for `HowIBuild`, reorder sections in `src/App.jsx` with alternating `section` / `section--alt` surfaces, and convert `Contact.jsx` from a freelance project brief into a recruiter-friendly outreach card with one-click email copy, verified links, and an optional inquiry note composer.

**Tech Stack:** React 19, JavaScript (ES2024), Vite 6, Plain CSS3 (CSS variables), Vitest + Testing Library, ESLint 9.

**Spec:** [2026-12-21-interviewer-first-portfolio-design.md](file:///c:/Portfolio/docs/superpowers/specs/2026-12-21-interviewer-first-portfolio-design.md)

## Global Constraints

- Follow `.agent/skills/portfolio-development/SKILL.md` (`agent/skills/SKILL.md`).
- Keep all personal bio, education, location, availability, and verified links (`patelparth15504@gmail.com`, `github.com/parth150904`, `linkedin.com/in/patelparth1509`, Google Drive direct-download resume) centralized in `src/data/profile.js`—no duplication across components.
- Do not invent academic marks, graduation year, client testimonials, or unconfirmed remote/relocation claims.
- Use plain CSS only (no Tailwind CSS in `src/`).
- Do not install `three` or any new npm packages in this plan.
- Preserve existing working features: `HeroScene.jsx` + `SceneFallback.jsx`, `ProjectModal.jsx` native `<dialog>`, mobile `<dialog>` drawer, and `useActiveSection.js` scrollspy.

## Review Focus

- **Removed `Services` references:** Ensure no orphaned import, CSS file, route/anchor (`#services`), or test reference to `Services` remains after deleting `Services.jsx`, `Services.css`, and `services.js`.
- **Alternating section surfaces after reordering:** Verify `Hero` -> `About` (`section--alt`) -> `Projects` (`section`) -> `Stack` (`section--alt`) -> `HowIBuild` (`section`) -> `Contact` (`section--alt`) alternate backgrounds cleanly with no two adjacent `section--alt` blocks.
- **Scrollspy & navigation synchronization:** Confirm `SECTION_IDS` in `src/App.jsx` matches `NAV_LINKS` in `src/data/navigation.js` (`about`, `work`, `stack`, `how-i-build`, `contact`) and every section renders a matching `id` with `tabIndex={-1}`.
- **Clipboard fallback on Contact:** Ensure clicking **Copy Email** handles browsers without `navigator.clipboard.writeText` gracefully and announces feedback via the `role="status"` live region without throwing.
- **Mailto encoding & empty fields:** Confirm **Open Mail App** works cleanly even when `Your Name` or `Message` is left empty.

---

### Task 1: Replace `services.js` with `process.js` and Remove Commercial `Services` Section

**Files:**
- Create: `src/data/process.js`
- Delete: `src/data/services.js`, `src/sections/Services.jsx`, `src/sections/Services.css`
- Modify: `src/sections/HowIBuild.jsx:1-6`
- Modify: `src/data/navigation.js:1-7`
- Test: `src/test/App.test.jsx`

**Interfaces:**
- Produces: `export const buildSteps` in `src/data/process.js` (array of `{ step, title, description }`).
- Produces: `export const NAV_LINKS` in `src/data/navigation.js` with ids `['about', 'work', 'stack', 'how-i-build', 'contact']` and labels `['About', 'Work', 'Stack', 'Process', 'Contact']`.

- [ ] **Step 1: Write the failing test**

Add assertions in `src/test/App.test.jsx` expecting primary navigation links `About`, `Work`, `Stack`, `Process` (`#how-i-build`), and `Contact`, and asserting `Services I Offer` is not in the document.

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test`
Expected: FAIL because `Services` link and `Services I Offer` heading are still rendered.

- [ ] **Step 3: Create `src/data/process.js`, update `HowIBuild.jsx` & `navigation.js`, and remove `Services` files**

Move `buildSteps` into `src/data/process.js`, update `HowIBuild.jsx` to import `buildSteps` from `../data/process`, update `NAV_LINKS` in `src/data/navigation.js`, and delete `src/data/services.js`, `src/sections/Services.jsx`, and `src/sections/Services.css`.

- [ ] **Step 4: Update `src/App.jsx` section order and alternating surfaces**

Update `SECTION_IDS` to `['hero', 'about', 'work', 'stack', 'how-i-build', 'contact']`, remove `Services` import/render, place `<About />` right after `<Hero />`, and update section surface classes across `Projects.jsx` (`section`), `Stack.jsx` (`section section--alt`), `HowIBuild.jsx` (`section`), and `Contact.jsx` (`section section--alt`).

- [ ] **Step 5: Run verification**

Run: `npm run lint; npm test`
Expected: ESLint passes with 0 errors and Task 1 test assertions pass.

---

### Task 2: Reframe `Header` and `Hero` Copy for Hiring Managers

**Files:**
- Modify: `src/components/Header.jsx:100-156`
- Modify: `src/sections/Hero.jsx:15-42`
- Modify: `src/data/profile.js:28-40`
- Test: `src/test/App.test.jsx`

**Interfaces:**
- Consumes: `profile.heroBadge`, `profile.positioning`, `profile.heroHeadline`, `profile.heroSummary` from `src/data/profile.js`.

- [ ] **Step 1: Write the failing test**

In `src/test/App.test.jsx`, assert Header CTA links to `#contact` with label `Get in Touch`, Hero primary CTA reads `View Projects` (`#work`), and Hero secondary CTA reads `About & Bio` (`#about`).

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test`
Expected: FAIL on `Get in Touch` and `View Projects` / `About & Bio` text checks.

- [ ] **Step 3: Update `Header.jsx`, `Hero.jsx`, and `profile.js`**

Update `Header.jsx` desktop and mobile CTA button text from `Let's Talk` to `Get in Touch`, update `Hero.jsx` buttons to `View Projects` (`#work`) and `About & Bio` (`#about`), and refine `profile.heroSummary` to emphasize Computer Engineering, full-stack web apps, and practical AI applications.

- [ ] **Step 4: Run verification**

Run: `npm run lint; npm test`
Expected: PASS.

---

### Task 3: Reframe `Contact` for Recruiter & Interview Outreach

**Files:**
- Modify: `src/sections/Contact.jsx:1-177`
- Modify: `src/sections/Contact.css`
- Test: `src/test/App.test.jsx`

**Interfaces:**
- Consumes: `profile.name`, `profile.availability`, `profile.location`, `profile.directLinks` from `src/data/profile.js`.
- Helper behavior: `handleCopyEmail` copies the email address from `emailChannel.value` and updates `statusMessage` (`role="status"`). `handleCopyNote` copies the formatted inquiry note (`Hi Parth, ...`) and updates `statusMessage`.

- [ ] **Step 1: Write the failing test**

In `src/test/App.test.jsx`, add tests verifying:
1. A **Copy Email** button copies `patelparth15504@gmail.com` to `navigator.clipboard.writeText` and updates the `role="status"` live region.
2. The inquiry composer uses `Inquiry Type` options (`Full-Stack Role`, `AI Developer Role`, `Project Collaboration`, `General Question`) and copies a formatted note with `Copy Message` while keeping `Open Mail App` (`mailto:patelparth15504@gmail.com`) working even with empty fields.

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test`
Expected: FAIL because `Copy Email`, `Inquiry Type`, and `Copy Message` do not exist yet.

- [ ] **Step 3: Refactor `Contact.jsx` and `Contact.css`**

Update `Contact.jsx` heading/description to candidate outreach, add a `Copy Email` action button beside the verified `mailto:` link, replace `BRIEF_TOPICS` with `INQUIRY_TYPES` (`Full-Stack Role`, `AI Developer Role`, `Project Collaboration`, `General Question`), and rename composer heading/CTA to `Quick Inquiry Note` / `Copy Message`. Style `.contact-channel__actions` cleanly in `Contact.css`.

- [ ] **Step 4: Run verification**

Run: `npm run lint; npm test; npm run build`
Expected: ESLint passes (0 errors), all Vitest tests pass, and `vite build` succeeds.

---

### Task 4: Sync Project Documentation & Final Verification

**Files:**
- Modify: `Document/PRD.md — Parth Patel Developer Portfolio.md`
- Modify: `Document/Design Specification.md`
- Modify: `Document/ARCHITECTURE.md — Parth Patel Developer Portfolio.md`
- Modify: `Document/PHASE.md — Parth Patel Developer Portfolio.md`
- Modify: `Document/MEMORY.md — Parth Patel Developer Portfolio.md`

- [ ] **Step 1: Update `PRD.md`, `Design Specification.md`, and `ARCHITECTURE.md`**

Align documented MVP sections, navigation links (`About`, `Work`, `Stack`, `Process`, `Contact`), `Get in Touch` CTA, `src/data/process.js` replacing `src/data/services.js`, and the removal of `Services.jsx` in favor of the interviewer-first portfolio structure.

- [ ] **Step 2: Update `PHASE.md` and `MEMORY.md`**

Record Approach 1 implementation completion and verified lint/test/build results.

- [ ] **Step 3: Run full final check**

Run: `npm run lint; npm test; npm run build`
Expected: `0` ESLint errors/warnings, all Vitest tests passing, and clean Vite production build.

---

## Self-Review

1. **Spec coverage:** Every section of [2026-12-21-interviewer-first-portfolio-design.md](file:///c:/Portfolio/docs/superpowers/specs/2026-12-21-interviewer-first-portfolio-design.md) (`Header` `About/Work/Stack/Process/Contact` + `Get in Touch`, `Hero` `View Projects` + `About & Bio`, `About` elevated below `Hero`, `Services` removed, `HowIBuild` kept as `Process`, `Contact` recruiter outreach + Copy Email, and Docs sync) maps directly to Tasks 1–4.
2. **Step scan:** Each task specifies exact files, interfaces, test assertions, and commands with zero ambiguous placeholders.
3. **Type & identifier consistency:** `buildSteps` (`src/data/process.js`), `NAV_LINKS` (`src/data/navigation.js`), `SECTION_IDS` (`src/App.jsx`), and `profile` (`src/data/profile.js`) match across all tasks.
4. **Review focus:** Orphaned `Services` files/links, alternating `section--alt` surfaces, scrollspy IDs, clipboard fallback, and empty-field `mailto:` handling are all explicitly covered.
