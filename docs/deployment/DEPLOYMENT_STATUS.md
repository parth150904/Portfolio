# Deployment Status & Verification Checklist

> **Honesty Rule:** A service is marked `DEPLOYED` only after its public URL has been configured, opened, and verified end-to-end. No live deployment URLs are fabricated or added to `src/data/projects.js` until verified.

---

## Current Deployment Matrix

| Application | Target Free Stack | Current Status | Public URL | Blocker / Next Action |
| :--- | :--- | :--- | :--- | :--- |
| **Personal Portfolio** | Vercel Hobby | **Ready Locally / Not Pushed** | Pending Vercel connect | Push commits to `parth150904/Portfolio` and import project in Vercel Hobby dashboard |
| **WhatTheMenu** | Vercel Hobby + Render Free + Atlas M0 + Cloudinary Free | **Frontend Live / Backend Unverified** | `https://whats-on-the-menu.vercel.app/` (already listed) | Verify/deploy Render Free backend + Atlas M0 + Cloudinary + Razorpay Test Mode, then test E2E |
| **CarShare (`AI-Sharing-Platform`)** | Railway Free (or Free PHP+MySQL) | **Live Link Added (Railway Turnstile Protected)** | `https://ai-sharing-platform-production-ebdf3029.up.railway.app/` | Linked in `src/data/projects.js` (`liveUrl`) per user confirmation; `HTTP 200 OK` serves a Railway edge Cloudflare Turnstile browser check (`429` occurs on non-browser HTTP clients); SQL hardening noted in project README remains planned |
| **Smart City Web Portal** | InfinityFree Free PHP+MySQL | **Blocked (Security Gate)** | None yet | Fix verified SQLi, plaintext passwords, unauthenticated `delete_*.php`, hardcoded user ID, and export `.sql` before uploading |
| **Smart Auction India (`SAI`)** | Vercel Hobby + Render Free + Atlas M0 | **Ready Locally / Not Deployed** | None yet | Provision Atlas M0, deploy `server/` to Render Free + `client/` to Vercel Hobby, run `seed:buyer` & verify E2E |

---

## Per-Application Verification Checklists

### 1. Personal Portfolio
- [x] Local production build passes (`npm run build` → `dist/`)
- [x] ESLint & Vitest suite pass (`npm run lint`, `10/10` tests)
- [x] `vercel.json` SPA rewrites & headers configured
- [ ] Pushed to `https://github.com/parth150904/Portfolio`
- [ ] Public Vercel URL opens over HTTPS
- [ ] All GitHub, LinkedIn, Email, and Resume download links verified live
- [ ] Mobile & desktop layouts verified in live browser without console errors

### 2. WhatTheMenu (`codifires/WhatTheMenu`)
- [ ] Render Free backend running with Atlas M0 + Cloudinary Free + `RAZORPAY_KEY_ID=rzp_test_*`
- [ ] `https://whats-on-the-menu.vercel.app/` loads and handles Render cold-start gracefully
- [ ] Guest QR menu (`/:cafeId/menu`), cart, test Razorpay checkout, and live Socket.IO order tracking verified
- [ ] Café Owner portal order progression & Cloudinary image upload verified
- [ ] Zero private credentials or live payment keys exposed

### 3. CarShare (`parth150904/AI-Sharing-Platform`)
- [ ] Database connection updated to env variables (`DB_HOST`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`)
- [ ] Interpolated SQL queries hardened with `mysqli_prepare` + `password_hash()`
- [ ] Safe demo ride/user seed data imported into MySQL
- [ ] `GEMINI_API_KEY` set server-side; AI chatbot & fare estimator verified (and graceful fallback checked)
- [ ] Leaflet.js / OpenStreetMap route map & PHPMailer simulation fallback verified on public URL

### 4. Smart City Web Portal (`parth150904/smart_city`)
- [ ] **Security Gate:** Prepared statements, `password_hash()`/`password_verify()`, auth guards on `delete_*.php` & `add_job.php`, `feedback.php` session user ID, upload MIME checks, DB casing fixed
- [ ] Clean `.sql` schema + safe demo data imported on InfinityFree MySQL
- [ ] Citizen registration/login, places, events, services, job submission, admin moderation, and feedback verified publicly
- [ ] No hardcoded localhost credentials or personal data exposed

### 5. Smart Auction India (`parth150904/SAI`)
- [ ] Atlas M0 + Render Free (`server/`) + Vercel Hobby (`client/`) deployed with `SELLER_SELF_SERVICE_ENABLED=false` and `BUYER_KYC_PHASE_2_ENABLED=false`
- [ ] Safe demo auctions + demo buyer seeded (`npm run seed:buyer`)
- [ ] Public auction discovery, live Socket.IO bidding, and ₹100 Dev Sandbox / Razorpay Test EMD hold verified
- [ ] Mobile layout & zero console errors verified on public URL
