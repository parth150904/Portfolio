# Smart Auction India (SAI)

Curated, admin-governed online auction marketplace for the Indian market — initial buyer-only release (`Guest`, `Buyer`, `Sub-Admin`, `Super-Admin`). Seller self-service is disabled (`SELLER_SELF_SERVICE_ENABLED=false`) and document-based Buyer KYC (`D-008`) is deferred to Phase 2.

---

## 1. Prerequisites
- **Node.js:** `v20+` (verified locally on `v24.19.0`) and **npm** (`v11.x`)
- **MongoDB:** Running MongoDB instance (`MONGODB_URI`, Replica Set `rs0` recommended for production transactions; automated integration tests run against `mongodb-memory-server`)

---

## 2. Project Structure

```text
c:\SAI\
├── server/                 # Node + Express 5 + Mongoose 8 backend API & financial foundation
│   ├── src/
│   │   ├── config/         # Zod-validated env config & Mongoose connection
│   │   ├── middlewares/    # Request ID, Express 5 input sanitizer, error handler, rate limiters, auth/RBAC/scope guards
│   │   ├── models/         # User, Auction, Bid, BidHold, Order, Payment, AuditLog, WebhookEvent, ForfeitureLedger
│   │   ├── routes/         # /api/health, /api/auth, /api/buyers, /api/auctions, /api/orders, /api/webhooks
│   │   ├── services/       # authService, otpService, emdService, razorpayService, paymentService, auditService
│   │   └── utils/          # Integer paise money helpers, UTC/3-calendar-month clamping helpers, logger, apiResponse
│   ├── tests/              # Unit & Supertest + MongoMemoryServer integration tests
│   ├── .env.example
│   └── package.json
├── client/                 # React 19 + Vite + React Router SPA foundation
│   ├── src/
│   │   ├── app/            # AppRoutes & PrivateRoute
│   │   ├── config/         # Phase-1 scope constants & public env readers
│   │   ├── contexts/       # AuthContext (buyer token/session sync)
│   │   ├── layouts/        # PublicLayout (Navbar + Footer matching MASTER.md tokens)
│   │   ├── pages/          # HomePage, LoginPage, RegisterPage, BuyerDashboardPage
│   │   ├── services/       # apiClient (single-flight refresh, normalized errors), authService, publicService
│   │   ├── styles/         # tokens.css & base.css (Sovereign Navy, Antique Brass, Warm Alabaster)
│   │   └── utils/          # INR paise formatting, IST display helpers, open-redirect sanitizer
│   ├── tests/              # Frontend route, redirect, formatting & app startup tests
│   ├── .env.example
│   └── package.json
├── design-system/          # MASTER.md & all 10 page specifications
├── docs/                   # Approved business decisions (D-016, D-017, pending D-014/D-017 late capture) & blueprints
└── SAI-Antigravity-Starter-Pack/
```

---

## 3. Installation & Environment Configuration

### Backend (`server/`)
```powershell
cd c:\SAI\server
copy .env.example .env
npm install
```
Configure `server/.env` placeholders:
- Required: `MONGODB_URI`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, `ADMIN_JWT_ACCESS_SECRET`
- Scope Locks (must stay `false`): `SELLER_SELF_SERVICE_ENABLED=false`, `BUYER_KYC_PHASE_2_ENABLED=false`
- Optional External Integration Credentials *(never commit real keys)*:
  - `GOOGLE_CLIENT_ID` (Google OAuth ID-token verification)
  - `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET` (Sandbox/Live Razorpay checkout & webhooks)
  - `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` (Email OTP delivery)
  - `FAST2SMS_API_KEY` (Indian `+91` SMS OTP delivery)

### Frontend (`client/`)
```powershell
cd c:\SAI\client
copy .env.example .env
npm install
```

---

## 4. Development Startup & Testing

### Start Backend (`http://localhost:3000`)
```powershell
cd c:\SAI\server
npm run dev
```

### Start Frontend (`http://localhost:5173`, proxies `/api` to `:3000`)
```powershell
cd c:\SAI\client
npm run dev
```

### Run Automated Tests
```powershell
# Backend unit & Supertest + MongoMemoryServer integration tests
cd c:\SAI\server
npm test

# Frontend unit, route-rendering & safety tests
cd c:\SAI\client
npm test
```

---

## 5. Implemented Endpoints (Initial Foundation)
- `GET /api/health` — Server readiness, DB connection status, Phase-1 flags, external provider configuration flags
- `POST /api/auth/register`, `/login`, `/google-login`, `/refresh`, `/logout`, `GET /api/auth/me`
- `POST /api/auth/email/send-otp`, `/email/verify-otp`, `/phone/send-otp`, `/phone/verify-otp`
- `GET /api/buyers/me/profile`, `/me/eligibility`, `/me/deposits`, `/me/orders` (read-only safe for timed-suspended buyers)
- `GET /api/auctions`, `GET /api/auctions/:id`, `GET/POST /api/auctions/:id/emd/status|initiate|verify`
- `GET /api/orders/my`, `GET /api/orders/:id`, `POST /api/orders/:id/payment/initiate|verify`
- `POST /api/webhooks/razorpay` (HMAC verified + duplicate event ID protected + `D-017` `pending_reconciliation` guard)
- `ALL /api/seller/*` & `ALL /api/verification/*` — Intentionally return `403` (`SELLER_SELF_SERVICE_DISABLED` / `FEATURE_DEFERRED_PHASE_2`).
