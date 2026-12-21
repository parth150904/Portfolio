# Design Spec: Interviewer-First Developer Portfolio (Approach 1)

**Date:** 2026-12-21  
**Project:** Parth Patel — Personal Developer Portfolio  
**Status:** Proposed — Awaiting User Approval

---

## 1. Intent & Why

The current MVP includes a commercial `"Services I Offer"` section (`Services.jsx`), client-oriented CTAs (`"Let's Talk"`), and a `"Project Brief Helper"` in `Contact.jsx`, while placing `About` near the bottom of the page. This makes the site feel like a freelance agency selling services rather than a personal developer portfolio built for **hiring managers, recruiters, and technical interviewers**.

Repositioning around **Approach 1 (Interviewer-First Developer Portfolio)** aligns the site with Parth Patel's actual goal: presenting his Computer Engineering background (Silver Oak University, Ahmedabad — Fresher), real full-stack & AI projects, technical stack, and engineering workflow clearly and honestly.

---

## 2. Goals, Non-Goals & Constraints

### Goals
- Remove commercial/freelance service-selling language and replace `Services` with an engineering-focused flow.
- Surface education, bio, core strengths, and verified links (`Email`, `GitHub`, and `Resume` once provided) immediately after the Hero so interviewers can evaluate Parth quickly.
- Reframe `Contact` around direct recruiter/interviewer outreach (one-click Copy Email, Open Mail App, GitHub, Resume slot, and an optional Interview/Inquiry message composer).
- Keep all personal details centralized in `src/data/profile.js` with zero duplicated personal data across components.
- Keep `PRD.md`, `Design Specification.md`, `ARCHITECTURE.md`, `PHASE.md`, and `MEMORY.md` aligned with the approved change.

### Non-Goals
- No backend API, database, or fake contact form submission.
- No installation of `three` or React Three Fiber in this change (handled under a separate user approval).
- No invented achievements, CGPA/marks, work history, or remote/relocation claims.

---

## 3. Approaches Considered

1. **Approach 1 — Interviewer-First Developer Portfolio (Selected):** Remove `Services.jsx`, elevate `About` right after `Hero`, rename `Services` nav link to `Process` (`#how-i-build`), and reframe Hero/Contact copy for hiring & engineering evaluation.
2. **Approach 2 — Reframe "Services" as "Areas of Interest":** Minimal structural change, but keeping a 4-card capabilities grid next to `Stack` and `Projects` remains somewhat repetitive and agency-like.
3. **Approach 3 — Streamlined 4-Section Portfolio:** Merges sections aggressively and removes the dedicated 5-step `How I Build` workflow, losing visibility into Parth's engineering process.

---

## 4. Detailed Design Suggestions (Approach 1)

### Page & Navigation Flow
`Header` (`About`, `Work`, `Stack`, `Process`, `Contact` + `Get in Touch` CTA)  
1. **Hero (`#hero`)** — `Full-Stack Developer | AI Application Builder` badge, `"I build useful digital products."`, CTAs **`View Projects`** (`#work`) and **`About & Bio`** (`#about`), core tech badges, and isolated 3D laptop composition on the right.
2. **About & Interviewer Snapshot (`#about`)** — Elevated directly below Hero. Left: Computer Engineering intro (`Silver Oak University, Ahmedabad`), builder philosophy, and 6 **Core Strengths** chips. Right: **Interviewer Snapshot** (`Target Role`, `Degree`, `University`, `Experience: Fresher`, `Location: Ahmedabad, Gujarat, India`, quick verified `Email` / `GitHub` / `Resume` pills) + **Active Portfolio Scope**.
3. **Featured Projects (`#work`)** — `"Things I've Built"` showcasing `QR Restaurant Ordering System (WhatTheMenu)` with live Vercel & GitHub links, `AI Sharing Platform` (`In Development`), `Smart Auction India` (`In Development`), and `AI Voiceover Concept` (`Concept`), each opening an accessible `<dialog>` details view.
4. **Technology Stack (`#stack`)** — Clean 3-group grid (`Frontend Engineering`, `Backend & Data`, `AI & Developer Workflow`).
5. **How I Build (`#how-i-build`)** — 5-step engineering process (`01 Understand the problem` → `05 Improve & optimize`) replacing commercial Services as the `Process` nav target.
6. **Contact (`#contact`)** — Candidate-friendly **Get in Touch** section: verified `Email` (`patelparth15504@gmail.com` with one-click **Copy Email** + `mailto:`), `GitHub`, pending `LinkedIn` / `Resume` slots, plus a clean **Quick Inquiry / Interview Note** composer (`Name`, `Inquiry Type`, `Message` → Copy or Open Mail App).
7. **Footer** — Matching nav links, verified links, and Silver Oak University / Ahmedabad summary.

---

## 5. Files Touched (After Approval)

- **Remove:** `src/sections/Services.jsx`, `src/sections/Services.css`, and commercial `services` export from `src/data/services.js` (renaming/refactoring remaining `buildSteps` into `src/data/process.js`).
- **Update:** `src/App.jsx`, `src/data/navigation.js`, `src/components/Header.jsx`, `src/sections/Hero.jsx`, `src/sections/Contact.jsx`, `src/sections/Contact.css`, `src/test/App.test.jsx`.
- **Docs Sync:** `Document/PRD.md — Parth Patel Developer Portfolio.md`, `Document/Design Specification.md`, `Document/ARCHITECTURE.md — Parth Patel Developer Portfolio.md`, `Document/PHASE.md — Parth Patel Developer Portfolio.md`, `Document/MEMORY.md — Parth Patel Developer Portfolio.md`.
