# Portfolio Project Reference Documentation

## Purpose

This directory (`docs/project-reference/`) stores the original, unmodified `README.md` files for Parth Patel's portfolio projects as internal development reference material.

Its goal is to ensure that any AI coding agent or developer writing project descriptions, case studies, feature lists, architecture explanations, or technical tags in this portfolio relies on **verified project documentation** rather than assumptions.

---

## Subfolder Mapping

| Subfolder | Portfolio Entry / Project | README Path |
| :--- | :--- | :--- |
| `what-the-menu/` | **WhatTheMenu** — Multi-Tenant QR Menu & Real-Time Café Ordering SaaS | `docs/project-reference/what-the-menu/README.md` |
| `ai-sharing-platform/` | **CarShare** — AI-Powered Peer-to-Peer Ride-Sharing Platform (`AI-Sharing-Platform` repo) | `docs/project-reference/ai-sharing-platform/README.md` |
| `smart-city/` | **Smart City Web Portal** — Smart City Kalol, Gujarat Digital Portal | `docs/project-reference/smart-city/README.md` |
| `smart-auction-india/` | **Smart Auction India (SAI)** — Curated Online Auction Marketplace | `docs/project-reference/smart-auction-india/README.md` |

---

## Rules for Using These Reference Files

1. **Project-specific truth:** Treat each `README.md` strictly as reference material for that single project.
2. **Never mix projects:** Never reuse features, tech stacks, or architecture details from one project's `README.md` to describe another project.
3. **Evidence required:** Do not claim features, metrics, security hardening, or technologies unless they are explicitly supported by the project's `README.md` or verified in its actual source code.
4. **Preserve originals:** Do not overwrite, delete, or rewrite the copied `README.md` files as AI summaries. Update them only when syncing from the upstream project's real documentation.
5. **Private to development:** These files are internal engineering reference only. Do not import them into the React bundle (`src/`) or expose raw reference documentation automatically on the public website.

---

## AI Agent Reading Instructions

Whenever working on a portfolio project card, project detail popup, or case study, follow this order:

1. Read `docs/project-reference/README.md`.
2. Read `docs/project-reference/PROJECT_INDEX.md`.
3. Open the relevant project's `README.md` inside `docs/project-reference/<project>/`.
4. Inspect the original project source code when necessary.
5. Understand the actual features, status, limitations, and workflow.
6. Only then write or update its portfolio description or case study.

The AI must never use one project's `README.md` to explain another project.
