# Project Reference Index

Central catalog mapping each portfolio project to its verified repository, local source references, copied `README.md`, category, documented status, and technologies extracted strictly from its original `README.md`.

---

## Overview Table

| Project Name | Folder | GitHub Repository | Local Source Folder | README Location | Category | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **WhatTheMenu** (Multi-Tenant QR Menu & Real-Time Café Ordering SaaS) | `docs/project-reference/what-the-menu/` | [https://github.com/codifires/WhatTheMenu](https://github.com/codifires/WhatTheMenu) | Not present in `c:\Portfolio` (README copied from `All_readme_files/WTM_README.md`) | [README.md](what-the-menu/README.md) | Full-Stack Multi-Tenant SaaS Web App | Live Deployment ([whats-on-the-menu.vercel.app](https://whats-on-the-menu.vercel.app/)) |
| **CarShare** (AI-Powered Peer-to-Peer Ride-Sharing Platform — `AI-Sharing-Platform`) | `docs/project-reference/ai-sharing-platform/` | [https://github.com/parth150904/AI-Sharing-Platform](https://github.com/parth150904/AI-Sharing-Platform) | Documented XAMPP path `C:\xampp\htdocs\carshare` (not present in `c:\Portfolio`; README copied from `All_readme_files/AI-Sharing-Platform_README.md`) | [README.md](ai-sharing-platform/README.md) | Full-Stack AI Web Application | In Development (Railway deployment linked at `https://ai-sharing-platform-production-ebdf3029.up.railway.app/`; Railway edge serves Cloudflare Turnstile browser check; planned SQL hardening noted in README) |
| **Smart City Web Portal** (Kalol, Gujarat) | `docs/project-reference/smart-city/` | [https://github.com/parth150904/smart_city](https://github.com/parth150904/smart_city) | Documented XAMPP path `C:\xampp\htdocs\smart_city` (not present in `c:\Portfolio`; README copied from `All_readme_files/Smart_city_README.md`) | [README.md](smart-city/README.md) | Academic Full-Stack Web Portal | Academic / Learning Project (Not production-hardened; see README limitations) |
| **Smart Auction India (SAI)** | `docs/project-reference/smart-auction-india/` | [https://github.com/parth150904/SAI](https://github.com/parth150904/SAI) | `c:\SAI\` (documented in README; README copied from `All_readme_files/SAI_README.md`) | [README.md](smart-auction-india/README.md) | Full-Stack Online Auction Marketplace | Initial Foundation / Phase-1 Buyer-Only Release in Development |

---

## Project Details (From Original READMEs Only)

### 1. WhatTheMenu
- **Folder:** `docs/project-reference/what-the-menu/`
- **README:** `docs/project-reference/what-the-menu/README.md`
- **GitHub Repository:** `https://github.com/codifires/WhatTheMenu`
- **Category:** Multi-Tenant QR Menu & Real-Time Café Ordering SaaS
- **Verified Technologies (from README):**
  - **Frontend:** React 19, React Router v7, Vite 6, Tailwind CSS v4, Axios, `socket.io-client`, `lucide-react`, Recharts, `jsPDF`, `react-hot-toast`, `react-qr-code`, `@dnd-kit`
  - **Backend:** Node.js, Express 4, MongoDB & Mongoose 8, Socket.IO 4, JWT (`jsonwebtoken`), `bcryptjs`, `express-validator`, `express-rate-limit`, `express-slow-down`, `node-cron`, `compression`
  - **Services & Tooling:** Razorpay SDK, Cloudinary + Multer, Nodemailer, Docker & Docker Compose

### 2. AI Sharing Platform (`CarShare`)
- **Folder:** `docs/project-reference/ai-sharing-platform/`
- **README:** `docs/project-reference/ai-sharing-platform/README.md`
- **GitHub Repository:** `https://github.com/parth150904/AI-Sharing-Platform`
- **Note for Portfolio Alignment:** The original README inside the `AI-Sharing-Platform` repository documents **CarShare — AI-Powered Peer-to-Peer Ride-Sharing Platform** (PHP + MySQL + Google Gemini + Leaflet.js). Future portfolio updates must align the portfolio card/details with this verified README rather than generic prompt-sharing assumptions.
- **Category:** AI-Powered Peer-to-Peer Ride-Sharing Web Application
- **Verified Technologies (from README):**
  - **Frontend:** HTML5, CSS3, JavaScript, jQuery, Material Icons, DM Sans & Space Grotesk
  - **Mapping & Geocoding:** Leaflet.js `1.9.4`, Leaflet Routing Machine, OpenStreetMap tiles, Nominatim Geocoding API
  - **Backend & Database:** PHP (`mysqli`, cURL, session auth), MySQL / MariaDB (`car_ride` database)
  - **AI & Email:** Google Gemini API (`gemini-3.6-flash` Function Calling & Fare Estimator), PHPMailer (Gmail SMTP + local `email_logs.txt` simulation fallback)

### 3. Smart City Web Portal
- **Folder:** `docs/project-reference/smart-city/`
- **README:** `docs/project-reference/smart-city/README.md`
- **GitHub Repository:** `https://github.com/parth150904/smart_city`
- **Category:** Academic / Learning Full-Stack Web Portal (Smart City Kalol, Gujarat)
- **Verified Technologies (from README):**
  - **Backend & Database:** PHP (procedural `mysqli`, `$_SESSION` auth, `move_uploaded_file`), MySQL / MariaDB (`smartcity` database)
  - **Citizen Frontend:** HTML5, CSS3/SCSS, Bootstrap 4, jQuery, Owl Carousel, Magnific Popup
  - **Admin Dashboard & Embeds:** AdminLTE 3, Bootstrap 4, DataTables, Font Awesome, Google Maps Embed, Google Fonts

### 4. Smart Auction India (SAI)
- **Folder:** `docs/project-reference/smart-auction-india/`
- **README:** `docs/project-reference/smart-auction-india/README.md`
- **GitHub Repository:** `https://github.com/parth150904/SAI`
- **Local Source Folder:** `c:\SAI\` (documented in `README.md`)
- **Category:** Curated Online Auction Marketplace (Buyer-Only Phase-1 Foundation)
- **Verified Technologies (from `README.md` & `c:\SAI\` source inspection):**
  - **Frontend:** React 19, Vite, React Router, custom CSS (`tokens.css` & `base.css`)
  - **Backend & Database:** Node.js, Express 5, Mongoose 8, MongoDB (with `mongodb-memory-server` & Supertest for tests), Zod, Socket.IO (`socketService.js` for live bidding)
  - **Auth & Integrations (optional/env-configured):** JWT access/refresh, Google OAuth ID-token verification, Razorpay checkout & HMAC webhooks (`emdService.js`, `paymentService.js`), Cloudinary (`cloudinaryService.js`), SMTP email OTP, Fast2SMS OTP
  - **Verified Phase-1 Scope (`c:\SAI\server\src\app.js`):** Buyer auth/OTP, auctions, live Socket.IO bidding, ₹100 EMD holds, orders, webhooks, and admin/sub-admin operations are mounted; `/api/seller` and `/api/verification` intentionally return `403` (`denySellerSelfService`, `denyPhase2BuyerKyc`).

---

## Missing or Unverified Documentation Log

- **All 4 original README files were located and copied verbatim** from `c:\Portfolio\All_readme_files\`.
- **Missing local app source directories inside `c:\Portfolio`:** Only the README files were present in `c:\Portfolio\All_readme_files\`; full application source code for `WhatTheMenu`, `CarShare`, and `smart_city` is hosted on their respective GitHub repositories, while `SAI` documents local path `c:\SAI\`.
- **Note on `Smart City` screenshots:** `Smart_city_README.md` references images in `admin/ss/` inside the `smart_city` repo; those screenshot files are not present in `c:\Portfolio`.
