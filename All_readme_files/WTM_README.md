# WhatTheMenu — Multi-Tenant QR Menu & Real-Time Café Ordering SaaS

**WhatTheMenu** is a full-stack, production-hardened, multi-tenant SaaS platform that lets cafés and restaurants run **zero-commission QR code menus, live kitchen order management, dual-flow Razorpay payments, and downloadable PDF receipts/invoices** — backed by real-time Socket.IO events and a Super Admin operations portal.

> **Why this project matters (Elevator Pitch):** Restaurants normally lose 20–30% margin to delivery aggregators or struggle with static PDF menus and manual counter billing. WhatTheMenu gives every café an isolated, themed QR ordering storefront (`/:cafeId/menu`), direct payment settlement to the café's own Razorpay/UPI account, real-time kitchen alerts, and a SaaS subscription engine managed by a Super Admin.

---

## System Architecture

```mermaid
flowchart TB
    subgraph Clients["Frontend Clients (React 19 + Vite 6 + Tailwind v4)"]
        CUST["Customer QR Storefront<br/>(No Auth · Live Tracking · PDF Receipt)"]
        OWN["Café Owner Portal<br/>(Orders · Menu · QRs · Revenue · Plan Invoices)"]
        ADM["Super Admin Panel<br/>(Tenants · SaaS Revenue · Audit Logs · Settings)"]
    end

    subgraph Backend["Backend API (Node.js + Express 4 + Socket.IO 4)"]
        SEC["Security Layer<br/>(CORS Allowlist · Rate Limiter · NoSQL Sanitizer · Request ID)"]
        AUTH["Auth & Tenant Guard<br/>(JWT · Role Auth · Live Plan Expiry Check)"]
        CTRL["Domain Controllers & State Machine<br/>(Order FSM · Razorpay Verify · Lifecycle Rollover)"]
        CRON["Background Cron Jobs<br/>(1m Payment Reconciler · Daily Plan Rollover · 15d Cleanup)"]
    end

    subgraph Data["Data & External Services"]
        DB[("MongoDB + Mongoose 8<br/>(Operational + Immutable Revenue Ledgers)")]
        RZP["Razorpay Gateway & HMAC Webhooks"]
        CLD["Cloudinary Media CDN"]
        SMTP["Nodemailer SMTP"]
    end

    Clients <-->|"REST + WebSockets"| SEC --> AUTH --> CTRL
    CTRL <--> DB
    CRON <--> DB
    CTRL <--> RZP
    RZP -->|"Raw-Body HMAC Webhooks"| Backend
    CTRL --> CLD
    CTRL --> SMTP
```

---

## Engineering Highlights (Technical & Interview Talking Points)

If you are reviewing this codebase for architecture or interview walkthroughs, these are the core engineering problems solved:

1. **Multi-Tenant Isolation & Security Hardening**
   - Every owner route enforces JWT authentication (`protect`), role checks (`authorize('owner' | 'superadmin')`), and active subscription validation (`requireActiveSubscription`).
   - Order creation recalculates subtotals, taxes, and totals strictly on the backend from DB `MenuItem` prices and rejects cross-tenant item IDs with structured security logs (`SECURITY_TENANT_ACCESS_DENIED`).
   - Global middleware enforces explicit CORS origin allowlisting, security headers (`X-Content-Type-Options`, `X-Frame-Options`, `HSTS`, `Permissions-Policy`), 1MB payload limits, recursive `noSqlSanitizer` (`$` / `.` key stripping), tiered rate limiting (`express-rate-limit` + optional Redis store), and centralized error redaction with correlation IDs (`request_id`).

2. **Concurrency-Safe Daily Order Token Generation (`DailyTokenCounter`)**
   - Live cafés experience simultaneous QR checkouts. Tokens (`#1`, `#2`, ...) are generated via an atomic MongoDB `findOneAndUpdate(..., { $inc: { seq: 1 } }, { upsert: true })` keyed by a unique `(cafe_id, date)` index in IST (`Asia/Kolkata`), including automatic recovery against existing orders on server restarts so token collisions never occur.

3. **Strict Order & Payment State Machine (`orderStateMachine.js`)**
   - Explicit transition allowlists prevent illegal state mutations:
     - `Order`: `new` → `accepted` → `preparing` → `ready` → `completed` (with controlled `cancelled` terminal state).
     - **Critical Invariant:** Once an order is `cancelled`, it cannot be revived or transitioned to `payment_status: received/completed`.

4. **Dual-Flow Razorpay Integration & Payment Idempotency**
   - **Flow 1 — SaaS Billing (Café Owner → Platform):** Recurring Monthly/Yearly plans (`pro`, `pro_plus`), HMAC signature verification (`timingSafeEqual`), anti-double-billing cleanup (cancelling superseded Razorpay subscriptions on plan switches), early-payment queuing (`upcoming_subscription`) with immediate rollover upon expiry (`subscriptionLifecycle.js`), and downloadable `jsPDF` tax invoices.
   - **Flow 2 — Customer Checkout (Customer → Café):** Supports each café's own Razorpay credentials (or platform fallback), raw-body HMAC webhook verification (`req.rawBody` captured prior to `express.json()`), and partial unique MongoDB indexes on `razorpay_order_id` / `razorpay_payment_id` to guarantee replay safety.
   - **Self-Healing Background Reconciler:** A 1-minute `node-cron` worker (`paymentReconciliationCron.js`, guarded by an overlap lock) polls pending Razorpay orders against the Razorpay Orders API to recover orders if a customer closes the browser before the frontend callback fires.

5. **Immutable Financial Ledgers vs Operational Pruning**
   - Operational `Order` records that remain `cancelled` or abandoned `failed` are pruned after 15 days (`orderCleanupCron.js`).
   - Financial audit collections (`OrderRevenue` and `SubscriptionHistory`) have **no TTL** and are permanently preserved even if a café account or operational order is later deleted.

6. **Real-Time Socket.IO Architecture**
   - Authenticated café rooms (`cafe-{cafeId}`), admin broadcast room (`admin-room`), and validated public order-tracking rooms (`order-{orderNumber}`) deliver instant order updates, waiter/bill call alerts (`staff-alert`), and subscription activation events with hardware notification chimes.

---

## Portals & Core Features

| Portal | Route | Key Capabilities |
| :--- | :--- | :--- |
| **Public Storefront** | `/` | Landing page, plan overview, contact & legal policy pages, maintenance mode gate |
| **Customer QR Menu** | `/:cafeId/menu` | No-login menu browsing (by ID or slug), veg/non-veg & search filters, cart, online Razorpay / counter checkout, live order tracker, Call Waiter / Request Bill alerts, PDF receipt download, chef reviews |
| **Café Owner Portal** | `/owner` | Live KPI dashboard, real-time order queue & history, menu/category CRUD with Cloudinary uploads & drag-and-drop reorder, table QR code generator/printer, payment ledger, daily/monthly/yearly revenue analytics, self-service Razorpay subscription + invoice PDF downloads, themes & support tickets |
| **Super Admin Panel** | `/admin` *(Login: `/admin/codifires`)* | Platform MRR & analytics, tenant directory with search/pagination & admin-authorized activation modal, SaaS revenue & payment logs, subscription ledger + audit history (including deleted cafés), plan pricing/feature CMS, global media library, support desk & system error logs |

---

## Tech Stack

- **Frontend:** React 19, React Router v7, Vite 6, Tailwind CSS v4, Axios, `socket.io-client`, `lucide-react`, Recharts, `jsPDF`, `react-hot-toast`, `react-qr-code`, `@dnd-kit`
- **Backend:** Node.js, Express 4, MongoDB & Mongoose 8, Socket.IO 4, JWT (`jsonwebtoken`), `bcryptjs`, `express-validator`, `express-rate-limit`, `express-slow-down`, `node-cron`, `compression`
- **External Services & Tooling:** Razorpay SDK, Cloudinary + Multer, Nodemailer, Docker & Docker Compose

---

## Project Structure

```text
WhatTheMenu/
├── backend/
│   ├── config/          # Database connection
│   ├── controllers/     # auth, admin, owner, customer, razorpay, support
│   ├── jobs/            # paymentReconciliationCron (1m), subscriptionCron (10am), orderCleanupCron (3am)
│   ├── middleware/      # auth, rateLimiter, errorHandler, requestId, noSqlSanitizer, upload, validator
│   ├── models/          # Admin, Cafe, Category, MenuItem, Order, OrderRevenue, DailyTokenCounter,
│   │                    # QRCode, Feedback, Settings, Subscription, SubscriptionHistory,
│   │                    # SubscriptionRequest, SupportTicket, GlobalMedia, SystemLog, WebhookLog
│   ├── routes/          # Express route modules (/api/auth, /admin, /owner, /menu, /orders, /feedback, /support, /settings)
│   ├── scripts/         # db_backup.js, ensure_indexes.js, migrate_payment_providers.js
│   ├── utils/           # subscriptionLifecycle, orderStateMachine, razorpay, dateTime, qrcode, logger, redact, sendEmail
│   ├── validators/      # express-validator request schemas
│   ├── server.js        # Express + Socket.IO + webhook raw-body entrypoint
│   └── .env.example     # Environment variables template
├── frontend/
│   ├── src/
│   │   ├── components/  # ProtectedRoute, NotificationBell, etc.
│   │   ├── context/     # AuthContext, CartContext, NotificationContext, ThemeContext
│   │   ├── layouts/     # AdminLayout, OwnerLayout, CustomerLayout
│   │   ├── pages/       # admin/, owner/, customer/, auth/, and public/legal pages
│   │   ├── services/    # api.js (Axios auth/public instances + SOCKET_URL)
│   │   └── utils/       # receiptHelpers.js (Order & Subscription PDFs), hardwareAlerts.js
│   └── vite.config.js   # Dev server (:3000) with /api, /uploads, /socket.io proxy to :5000
├── DOC/                 # Architecture, API, Database Schema, Design, Security & Deployment docs
└── docker-compose.yml   # Multi-container setup (mongo:7.0, backend :5000, frontend :80)
```

---

## Quick Start (Local Development)

### Prerequisites
- **Node.js** (v18+) & **npm**
- **MongoDB** (local or MongoDB Atlas)
- Optional for payments/uploads/emails: **Razorpay**, **Cloudinary**, and **SMTP** credentials (see [backend/.env.example](backend/.env.example))

### Option A: Run Manually

**1. Backend (`http://localhost:5000`)**
```bash
cd backend
npm install
# Create .env from backend/.env.example and set MONGO_URI, JWT_SECRET, etc.
npm run dev
```

**2. Frontend (`http://localhost:3000`)**
```bash
cd frontend
npm install
npm run dev
```
Vite automatically proxies `/api`, `/uploads`, and `/socket.io` requests to `http://127.0.0.1:5000` (defined in [frontend/vite.config.js](frontend/vite.config.js)).

### Option B: Run with Docker Compose
```bash
docker compose up --build
```
- **Frontend:** `http://localhost:80`
- **Backend API:** `http://localhost:5000`
- **MongoDB:** `localhost:27017`

---

## Testing & Verification

The `backend/` directory includes modular test suites covering models, workflows, payments, security, and error handling:

| Command (`cd backend`) | Coverage |
| :--- | :--- |
| `npm test` (`test_smoke.js`) | Fast CI smoke check — model schemas, routes, controllers, middleware & `.env.example` (no DB required) |
| `npm run test:all` (`test_run_all.js`) | Consolidated runner across Smoke + Phases 5, 7, 8, 9, 10, 11, and 12 |
| `npm run test:negative` | Automated negative, boundary & validation attack tests |

Frontend production build check (`cd frontend`):
```bash
npm run build
```

---

## Further Documentation
Detailed technical specifications are maintained in [DOC/](DOC/):
- [ARCHITECTURE_DOC.md](DOC/ARCHITECTURE_DOC.md) — System design & data flows
- [API_DOC.md](DOC/API_DOC.md) — Endpoint specifications
- [DATABASE_SCHEMA_DOC.md](DOC/DATABASE_SCHEMA_DOC.md) — Mongoose schemas & indexes
- [SECURITY_DOC.md](DOC/SECURITY_DOC.md) — Auth, rate limiting, CORS & payment security
- [FEATURES_DOC.md](DOC/FEATURES_DOC.md) — Feature specifications
- [DEPLOYMENT_DOC.md](DOC/DEPLOYMENT_DOC.md) — Production deployment guide
