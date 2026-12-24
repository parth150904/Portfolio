# Free-Tier Deployment Documentation

This folder (`docs/deployment/`) documents the **zero-cost hosting plan**, verified environment variable templates, security prerequisites, current deployment status, and interview demo walkthroughs for **Parth Patel's Portfolio** and all four showcased projects.

---

## Core Free-Hosting Principles

1. **Free plans only:** Use free tiers exclusively (Vercel Hobby, Render Free Web Service, MongoDB Atlas Free M0, Cloudinary Free, InfinityFree Free PHP+MySQL / Railway Free Trial limits monitored). Never upgrade to paid tiers, enable paid add-ons, or add a billing method to bypass free limits.
2. **Never commit secrets:** Keep real API keys, MongoDB URIs, JWT secrets, Razorpay keys, and database passwords strictly inside hosting provider environment dashboards—never in GitHub, source code, or these docs.
3. **Test/Sandbox payments only:** Both **WhatTheMenu** and **Smart Auction India** must run exclusively in **Razorpay Test / Dev Sandbox mode** for public portfolio demos.
4. **Honesty before public links:** Never add a `liveUrl` in `src/data/projects.js` until the public deployment has been opened, tested, and verified end-to-end.
5. **Security gate for PHP apps:** **Smart City Web Portal** (and SQL hardening in **CarShare**) must pass their documented security fixes before public hosting.

---

## Documents in This Folder

- [`HOSTING_PLAN.md`](HOSTING_PLAN.md) — Platform selection, compatibility check, architecture, free-tier limits, and security prerequisites for each of the 5 apps.
- [`DEPLOYMENT_STATUS.md`](DEPLOYMENT_STATUS.md) — Real-time deployment status, verified checks, blockers, and the 15-point public verification checklist per app.
- [`ENVIRONMENT_VARIABLES.md`](ENVIRONMENT_VARIABLES.md) — Exact required environment variables (placeholders only) verified from source code for all 5 applications.
- [`DEMO_GUIDE.md`](DEMO_GUIDE.md) — Interview walkthrough script, safe demo credentials/flows, cold-start handling, and disabled-feature explanations.

---

## Execution Order (Project by Project)

```text
1. Personal Portfolio (Vercel Hobby)
        ↓
2. WhatTheMenu (Vercel Hobby + Render Free + MongoDB Atlas M0 + Cloudinary Free)
        ↓
3. Smart Auction India (Vercel Hobby + Render Free + MongoDB Atlas M0 — Phase 1 Buyer Release)
        ↓
4. CarShare / AI-Sharing-Platform (SQL Security Hardening → Railway / Free PHP+MySQL)
        ↓
5. Smart City Web Portal (Mandatory Security Fixes → InfinityFree Free PHP+MySQL)
```
