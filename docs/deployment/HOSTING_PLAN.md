# Free Hosting Plan & Compatibility Verification

Verified against the actual source code and `README.md` documentation of all five applications.

---

## 1. Personal Portfolio (`c:\Portfolio`)

- **Repository:** `https://github.com/parth150904/Portfolio.git`
- **Hosting Provider:** **Vercel Hobby (Free)**
- **App Type:** Static React 19 + Vite 6 SPA (`vercel.json` included at repo root)
- **Database / Backend:** None (static frontend)
- **Build Config:**
  - Framework Preset: `Vite`
  - Build Command: `npm run build`
  - Output Directory: `dist`
- **Free-Plan Limits:** Unlimited static deployments on Vercel Hobby for personal/non-commercial portfolio use; automatic `*.vercel.app` HTTPS subdomain.
- **Verification Needed Before Live:** Push latest local commits to `origin/main` (requires user push) and import `parth150904/Portfolio` in Vercel dashboard.

---

## 2. WhatTheMenu (`https://github.com/codifires/WhatTheMenu`)

- **Frontend Hosting:** **Vercel Hobby (Free)** — Root Directory `frontend`, Build Command `npm run build`, Output Directory `dist` (`https://whats-on-the-menu.vercel.app/` already deployed).
- **Backend Hosting:** **Render Free Web Service** — Root Directory `backend`, Build Command `npm install`, Start Command `npm start` (`node server.js`).
- **Database:** **MongoDB Atlas Free M0** (512 MB shared cluster).
- **Media Storage:** **Cloudinary Free Plan** (already integrated via `multer` + Cloudinary SDK; do not rely on Render ephemeral local disk for permanent uploads).
- **Payments:** **Razorpay Test Mode ONLY** (`rzp_test_*`). Never configure live merchant keys.
- **Source Compatibility Notes Verified in `backend/server.js`:**
  - Supports `ALLOWED_ORIGINS` and `FRONTEND_URL` comma-separated CORS allowlists shared across Express and Socket.IO.
  - Exposes `TRUST_PROXY=1` behind Render's reverse proxy for rate limiting and HTTPS redirect checks.
  - Socket.IO client automatically handles reconnection; frontend must set production `VITE_API_URL` / `VITE_SOCKET_URL` and display friendly loading states during Render Free 15-minute idle cold starts (~30–50s). Do **not** deploy external keep-alive ping bots.

---

## 3. CarShare — AI-Powered Ride-Sharing Platform (`https://github.com/parth150904/AI-Sharing-Platform`)

- **Hosting Provider:** **Railway Free Tier** (Docker PHP + Apache + Railway MySQL) **or** **InfinityFree Free PHP + MySQL** if Railway's free trial credits expire or require a payment card.
- **App Type:** Server-rendered PHP (`mysqli`, `cURL`, `$_SESSION`) + MySQL/MariaDB (`car_ride`).
- **Compatibility & Pre-Deployment Requirements Verified in Source (`user/api_chatbot.php`, `user/ride_serch.php`, `includes/mailer.php`):**
  1. **Database Config:** `config.php` and `admin/dbconnection.php` must read `DB_HOST`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`, `DB_PORT` from environment variables (with safe local fallback) instead of hardcoded XAMPP `root` credentials.
  2. **Gemini API Key:** Keep `GEMINI_API_KEY` strictly server-side (`$_ENV` / container env). Never expose it in JS or GitHub. If missing or rate-limited, `api_chatbot.php` and `api_fare_estimator.php` gracefully return an offline notice without crashing the app.
  3. **Email Simulation Mode:** Leaving `SMTP_PASSWORD` blank safely routes booking emails to `email_logs.txt` in `includes/mailer.php`, so demos work even without Gmail SMTP credentials.
  4. **Mandatory Security Check Before Public Hosting:** `user/ride_serch.php` and related handlers currently contain interpolated `mysqli_query` calls. Migrate SQL queries to prepared statements (`mysqli_prepare`) and password checks to `password_hash()`/`password_verify()` before exposing publicly.
  5. **Free-Plan Limits:** Railway's free plan enforces monthly compute/credit caps; monitor usage and stop if a card or upgrade is requested.

---

## 4. Smart City Web Portal (`https://github.com/parth150904/smart_city`)

- **Hosting Provider:** **InfinityFree Free PHP + MySQL Hosting** (standard Apache + PHP + MySQL; 0 cost, no credit card).
- **App Type:** Server-rendered PHP (`mysqli`) + AdminLTE 3 + MySQL (`smartcity`).
- **MANDATORY SECURITY GATE — DO NOT DEPLOY PUBLICLY UNTIL FIXED & VERIFIED:**
  Code inspection verified the following security issues that must be resolved in `parth150904/smart_city` before uploading to InfinityFree:
  1. **SQL Injection:** All queries interpolate `$_POST` / `$_GET` directly into `mysqli_query()`. Convert to `mysqli_prepare()` prepared statements.
  2. **Plain-Text Passwords:** `user_register.php`, `user_login.php`, `admin/register.php`, and `admin/login.php` store/compare raw passwords. Migrate to `password_hash()` and `password_verify()`.
  3. **Unauthenticated Admin Delete Routes:** `admin/delete_bill_services.php`, `delete_government_services.php`, `delete_events.php`, `delete_places.php`, and `delete_job_services.php` do not include `admin/includes/main_header.php` (`$_SESSION['registration_id']` guard), allowing unauthenticated deletion—must add admin session auth + POST/CSRF protection.
  4. **Broken Citizen Session Guard & Hardcoded User ID:** `add_job.php` lacks a server-side `$_SESSION['user_registration_id']` guard; `feedback.php` hardcodes `user_registration_id = 1` instead of using `$_SESSION['user_registration_id']`.
  5. **Database Config & Linux Case-Sensitivity:** Extract hardcoded `mysqli_connect("localhost","root","","smartcity")` calls into one `includes/db.php` reading env/config credentials; fix `index.php` `"smartCity"` casing mismatch and `admin/edit_job_services.php` / `delete_job_services.php` lowercase redirect (`manage_job_services.php` vs `manage_Job_services.php`).
  6. **Upload Validation & `.sql` Export:** Restrict `move_uploaded_file` uploads by MIME type and extension allowlist (`jpg`, `jpeg`, `png`, `webp`), and export a clean `.sql` schema + safe demo data (excluding any real user/admin data).

---

## 5. Smart Auction India (`c:\SAI` / `https://github.com/parth150904/SAI`)

- **Inspection Summary (`c:\SAI\server` & `c:\SAI\client`):**
  - **Frontend (`client/`):** React 19 + Vite 6 + React Router 7 SPA (`npm run build` → `dist/`). Uses `VITE_API_BASE_URL` for backend API requests.
  - **Backend (`server/`):** Node.js + Express 5 + Mongoose 8 + Socket.IO 4 + Zod (`npm start` → `node src/index.js`). Validates env strictly via `loadEnvConfig()` in `server/src/config/env.js` (requires `NODE_ENV`, `MONGODB_URI`, and 32+ char `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, `ADMIN_JWT_ACCESS_SECRET` in production).
  - **Database:** MongoDB (Replica Set recommended for multi-doc transactions; Atlas Free M0 works for Phase-1 buyer demo).
  - **Phase-1 Boundaries Verified in `server/src/app.js`:** `/api/seller` and `/api/verification` intentionally return `403`. `SELLER_SELF_SERVICE_ENABLED` and `BUYER_KYC_PHASE_2_ENABLED` must stay `false`.
- **Selected Free Hosting Stack:**
  - **Frontend:** **Vercel Hobby (Free)** (`client/` root, `npm run build`, `dist`)
  - **Backend + Socket.IO:** **Render Free Web Service** (`server/` root, `npm install`, `npm start`)
  - **Database:** **MongoDB Atlas Free M0**
  - **Media:** **Cloudinary Free** (optional; signed direct upload configured on server)
  - **Payments:** **Razorpay Sandbox / Dev Sandbox** (`RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET` test keys or omitted for built-in Dev Sandbox EMD mode).
  - **Status:** Preserve **`In Development`** status on the portfolio until publicly deployed and verified.
