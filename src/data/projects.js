export const projects = [
  {
    id: 'what-the-menu',
    title: 'QR Restaurant Ordering System',
    subtitle: 'WhatTheMenu — Multi-Tenant QR Menu & Real-Time Café Ordering SaaS',
    category: 'FULL-STACK SAAS APPLICATION',
    status: 'Live Project',
    statusTone: 'lime',
    shortDescription:
      'A multi-tenant QR menu and real-time café ordering platform featuring live kitchen updates, dual-flow Razorpay payments, and PDF receipts.',
    overview:
      'WhatTheMenu is a multi-tenant SaaS application built for cafés and restaurants to run isolated digital storefronts accessed directly via table QR codes (/:cafeId/menu). It connects a no-login customer ordering flow with a Café Owner portal and a Super Admin operations console.',
    purpose:
      'Enable independent cafés and restaurants to accept digital table orders and settle payments directly without paying 20–30% aggregator commissions or relying on static PDF menus.',
    problem:
      'Restaurants lose margin to third-party delivery aggregators, while static PDF menus and manual counter billing slow down table service and lead to kitchen order errors during peak hours.',
    intendedUsers:
      'Dine-in restaurant guests, café owners/kitchen staff managing live orders, and SaaS platform administrators.',
    objectives: [
      'Provide instant, no-login QR menu browsing and cart checkout for dine-in guests.',
      'Deliver real-time order updates and waiter/bill call alerts to the kitchen portal.',
      'Isolate every café tenant with backend price recalculation and role-guarded APIs.',
      'Support both customer-to-café checkout and café-to-platform SaaS subscription billing via Razorpay.',
    ],
    workflow: [
      {
        step: '01',
        actor: 'Guest',
        detail: 'Scans table QR code to open /:cafeId/menu with veg/non-veg & search filters.',
      },
      {
        step: '02',
        actor: 'Checkout',
        detail: 'Selects items, chooses online Razorpay or counter payment, and submits order.',
      },
      {
        step: '03',
        actor: 'Backend API',
        detail: 'Recalculates item totals from MongoDB MenuItem prices and assigns atomic IST token.',
      },
      {
        step: '04',
        actor: 'Socket.IO',
        detail: 'Emits live order & staff-alert events to cafe-{cafeId} and order-{orderNumber} rooms.',
      },
      {
        step: '05',
        actor: 'Owner & Guest',
        detail: 'Owner advances order FSM (new → preparing → ready → completed); guest downloads PDF receipt.',
      },
    ],
    features: [
      {
        title: 'No-Login Customer QR Storefront',
        description:
          'Guests scan table QR codes to browse themed menus by café ID or slug, filter dishes, place orders, call waiters/request bills, and download jsPDF receipts.',
        behavior:
          'Routes validate tenant status, compute order totals server-side, and subscribe the guest to room order-{orderNumber}.',
        status: 'Implemented',
      },
      {
        title: 'Real-Time Kitchen Queue & State Machine',
        description:
          'Café owners receive instant Socket.IO order notifications with audio chimes and move tickets through explicit lifecycle states.',
        behavior:
          'orderStateMachine.js enforces allowed transitions (new → accepted → preparing → ready → completed) and prevents cancelled orders from receiving payments.',
        status: 'Implemented',
      },
      {
        title: 'Dual-Flow Razorpay Payments & Reconciliation',
        description:
          'Supports per-café Razorpay customer checkouts as well as monthly/yearly SaaS owner plans with PDF tax invoices.',
        behavior:
          'Verifies raw-body HMAC signatures (req.rawBody), guards replay via unique indexes, and runs a 1-minute node-cron reconciler for abandoned callbacks.',
        status: 'Implemented',
      },
      {
        title: 'Menu, QR Generator & Cloudinary Media',
        description:
          'Owners create categories and items with drag-and-drop ordering (@dnd-kit), Cloudinary image uploads, and printable table QR codes.',
        behavior:
          'Multer + Cloudinary upload middleware persists media URLs while daily token counters stay scoped per (cafe_id, date).',
        status: 'Implemented',
      },
      {
        title: 'Super Admin Multi-Tenant Console',
        description:
          'Platform operators monitor MRR analytics, approve/manage tenant cafés, inspect immutable revenue ledgers, and triage support tickets.',
        behavior:
          'Protected by JWT role authorization (superadmin), audit logging, and immutable OrderRevenue / SubscriptionHistory records.',
        status: 'Implemented',
      },
    ],
    architecture: {
      description:
        'Decoupled React 19 SPA communicating via REST + Socket.IO WebSockets with an Express 4 / Node.js backend, MongoDB persistence, and cron background workers.',
      layers: [
        {
          name: 'Frontend Clients',
          summary: 'React 19, React Router v7, Vite 6, Tailwind CSS v4 (Customer, Owner & Admin layouts).',
        },
        {
          name: 'Security & API Middleware',
          summary: 'CORS allowlist, HSTS/CSP headers, NoSQL $/. sanitizer, rate limiting, request ID tracing, JWT + tenant checks.',
        },
        {
          name: 'Domain & Cron Workers',
          summary: 'Order/payment FSM, atomic DailyTokenCounter, 1m payment reconciliation cron, 15d abandoned-order cleanup.',
        },
        {
          name: 'Data & External Services',
          summary: 'MongoDB + Mongoose 8, Socket.IO 4, Razorpay HMAC webhooks, Cloudinary CDN, Nodemailer SMTP.',
        },
      ],
    },
    technologies: {
      frontend: [
        { name: 'React 19 & Vite 6', role: 'Component UI for customer, owner, and admin portals' },
        { name: 'Tailwind CSS v4', role: 'Utility styling across portal layouts' },
        { name: 'Socket.IO Client', role: 'Live kitchen queue and guest order status tracking' },
        { name: 'jsPDF & react-qr-code', role: 'Printable table QR codes, receipts, and tax invoices' },
      ],
      backend: [
        { name: 'Node.js & Express 4', role: 'REST API, middleware pipeline, and webhook capture' },
        { name: 'Socket.IO 4', role: 'Room-scoped real-time order and staff alert broadcasts' },
        { name: 'node-cron', role: '1-minute Razorpay reconciliation and plan lifecycle jobs' },
      ],
      database: [
        { name: 'MongoDB & Mongoose 8', role: 'Tenant schemas, atomic token counters, and financial ledgers' },
      ],
      integrations: [
        { name: 'Razorpay SDK & Webhooks', role: 'Customer checkout and recurring SaaS billing' },
        { name: 'Cloudinary & Nodemailer', role: 'Menu image CDN and transactional emails' },
      ],
      tools: [
        { name: 'Docker & Compose', role: 'Multi-container local setup (Mongo, backend, frontend)' },
        { name: 'Smoke & Negative Tests', role: 'Schema, controller, and validation attack test scripts' },
      ],
    },
    challenges: [
      {
        challenge: 'Simultaneous QR checkouts causing duplicate daily order tokens',
        impact: 'Concurrent diners at the same café could collide on counter numbers.',
        resolution:
          'Implemented DailyTokenCounter using atomic MongoDB findOneAndUpdate ($inc) keyed by (cafe_id, IST date) with restart recovery.',
      },
      {
        challenge: 'Customers closing the browser before Razorpay callback fires',
        impact: 'Paid orders could remain stuck in pending payment state.',
        resolution:
          'Added raw-body HMAC webhook verification plus a locked 1-minute paymentReconciliationCron worker polling Razorpay Orders API.',
      },
      {
        challenge: 'Preventing illegal order/payment state mutations across tenants',
        impact: 'Tampered requests could alter prices or mark cancelled orders as paid.',
        resolution:
          'Enforced server-side MenuItem price lookup, cross-tenant ID rejection, and orderStateMachine.js transition allowlists.',
      },
    ],
    learnings: [
      'Designing multi-tenant backend isolation where totals and permissions are never trusted from the client.',
      'Combining atomic database counters, state machines, webhooks, and cron reconciliation for payment reliability.',
      'Scoping Socket.IO rooms per tenant and per order while sharing CORS validation across HTTP and WebSockets.',
    ],
    cardTags: ['React 19', 'Node.js', 'Express 4', 'MongoDB', 'Socket.IO', 'Razorpay'],
    previewType: 'qr-ordering',
    previewAlt:
      'Architectural diagram preview of WhatTheMenu showing a QR menu storefront and real-time kitchen order queue.',
    liveUrl: 'https://whats-on-the-menu.vercel.app/',
    sourceUrl: 'https://github.com/codifires/WhatTheMenu',
  },
  {
    id: 'ai-sharing-platform',
    title: 'CarShare — AI-Powered Ride-Sharing Platform',
    subtitle: 'Peer-to-Peer Carpooling Web App with Gemini AI & Route Mapping',
    category: 'FULL-STACK AI WEB APPLICATION',
    status: 'In Development',
    statusTone: 'purple',
    shortDescription:
      'A peer-to-peer carpooling platform built with PHP, MySQL, Leaflet.js, and Google Gemini AI featuring conversational ride booking, AI fare estimation, and smart match scoring.',
    overview:
      'CarShare (hosted under the AI-Sharing-Platform repository) connects drivers offering empty seats with passengers traveling along the same route. Alongside standard search, hosting, and booking dashboards, it integrates Google Gemini function calling, AI fare estimation, interactive OpenStreetMap routing, and automated email receipts.',
    purpose:
      'Make intercity carpooling easier to coordinate by combining structured seat booking with natural-language AI ride search, fair INR price guidance, and route visualization.',
    problem:
      'Coordinating shared rides manually across informal chats lacks transparent fare guidance, seat capacity tracking, route clarity, and reliable booking confirmations.',
    intendedUsers:
      'Passengers looking for affordable intercity seats, drivers hosting trips with spare capacity, and platform admins moderating users and rides.',
    objectives: [
      'Provide a unified passenger and driver dashboard for hosting rides, approving seat requests, and tracking bookings.',
      'Integrate a multilingual Gemini assistant capable of querying and mutating ride bookings safely through server-side tools.',
      'Visualize origin, optional waypoint, and destination routes with live geocoding via Leaflet.js and OpenStreetMap.',
      'Highlight higher-rated, fairly priced rides automatically using a transparent match scoring formula.',
    ],
    workflow: [
      {
        step: '01',
        actor: 'Driver / Passenger',
        detail: 'Logs in via PHP session auth to host a ride (add_ride.php) or search trips (ride.php) / open AI chat.',
      },
      {
        step: '02',
        actor: 'Maps & AI Price',
        detail: 'Nominatim geocodes cities onto Leaflet Routing Machine; Gemini estimates fair INR seat pricing.',
      },
      {
        step: '03',
        actor: 'Match & AI Tools',
        detail: 'ride_serch.php ranks rides by rating/price score, or api_chatbot.php invokes 5 scoped PHP database tools.',
      },
      {
        step: '04',
        actor: 'Booking & Mail',
        detail: 'Seat reservation writes to ride_book; PHPMailer sends HTML receipt (or logs to email_logs.txt in simulation mode).',
      },
      {
        step: '05',
        actor: 'Completion',
        detail: 'Driver approves/rejects requests; post-ride 5-star reviews update future match rankings.',
      },
    ],
    features: [
      {
        title: 'Multilingual Function-Calling AI Chatbot',
        description:
          'Floating assistant maintaining $_SESSION chat history that handles ride search, booking, creation, and cancellation in English, Hindi, or Gujarati.',
        behavior:
          'user/api_chatbot.php declares 5 scoped tools (get_user_bookings, search_available_rides, book_a_ride, cancel_booking, add_new_ride) tied to $_SESSION["id"].',
        status: 'Implemented',
      },
      {
        title: 'AI Fair-Price Estimator',
        description:
          'Suggests a reasonable per-seat INR fare and brief rationale while a driver creates a ride offer.',
        behavior:
          'user/api_fare_estimator.php sends origin and destination to Gemini via AJAX POST and parses structured JSON output.',
        status: 'Implemented',
      },
      {
        title: 'Interactive Leaflet.js Route Mapping',
        description:
          'Renders start, optional via waypoint, and destination routes on interactive maps during ride creation and booking.',
        behavior:
          'Debounced (1.5s) OpenStreetMap Nominatim geocoding paired with Leaflet 1.9.4 and Leaflet Routing Machine.',
        status: 'Implemented',
      },
      {
        title: 'Smart Ride Match Scoring',
        description:
          'Ranks available rides so higher-rated drivers with fair pricing surface first with a Best Match banner.',
        behavior:
          'user/ride_serch.php subtracts booked seats from capacity and sorts by ($avg_rating * 10) + min($total_rev, 10) - ($ppc / 100).',
        status: 'Implemented',
      },
      {
        title: 'Unified Dashboard, Reviews & Mailer Fallback',
        description:
          'Tabbed dashboard (Your Booking, Your Car, Requests, Confirmed), 5-star peer reviews, support tickets, admin KPIs, and PHPMailer receipts.',
        behavior:
          'includes/mailer.php sends Gmail SMTP receipts or switches automatically to email_logs.txt simulation when SMTP_PASSWORD is empty.',
        status: 'Implemented',
      },
      {
        title: 'Security & Concurrency Hardening',
        description:
          'README documents migrating remaining interpolated SQL queries to prepared statements, password_hash(), CSRF tokens, and transactional seat locking.',
        behavior:
          'Documented in README roadmap; current source still contains interpolated mysqli_query calls.',
        status: 'Planned',
      },
    ],
    architecture: {
      description:
        'PHP & MySQL server-rendered web architecture with AJAX endpoints connecting browser UI (jQuery + Leaflet) to MySQL tables, PHPMailer SMTP, and Google Gemini REST APIs.',
      layers: [
        {
          name: 'Frontend UI & Maps',
          summary: 'HTML5, custom CSS design tokens (carshare.css, dashboard.css), JavaScript, jQuery, Leaflet.js 1.9.4.',
        },
        {
          name: 'PHP Application & AI Endpoints',
          summary: 'Session-authenticated pages under /user and /admin plus AJAX endpoints (api_chatbot.php, api_fare_estimator.php, ride_serch.php).',
        },
        {
          name: 'MySQL Database',
          summary: 'car_ride schema tables: users, car_ride, ride_book, city, reviews, and support_tickets.',
        },
        {
          name: 'External Integrations',
          summary: 'Google Gemini API (Function Calling), OpenStreetMap Nominatim, and PHPMailer (SMTP / local log fallback).',
        },
      ],
    },
    technologies: {
      frontend: [
        { name: 'HTML5, CSS3 & JavaScript', role: 'Landing, auth, and tabbed passenger/driver dashboards' },
        { name: 'jQuery & Material Icons', role: 'AJAX ride search, tabs, and chatbot UI interactions' },
      ],
      backend: [
        { name: 'PHP (mysqli & cURL)', role: 'Session auth, ride CRUD, match ranking, and API proxies' },
      ],
      database: [
        { name: 'MySQL / MariaDB', role: 'Relational storage for users, rides, bookings, reviews, and tickets' },
      ],
      integrations: [
        { name: 'Google Gemini API', role: 'Multilingual tool-calling assistant and INR fare estimator' },
        { name: 'Leaflet.js & OpenStreetMap', role: 'Geocoding and interactive route waypoint visualization' },
        { name: 'PHPMailer', role: 'HTML booking email receipts with local log simulation fallback' },
      ],
      tools: [
        { name: 'XAMPP (Apache + MySQL)', role: 'Local development environment and phpMyAdmin setup' },
      ],
    },
    challenges: [
      {
        challenge: 'Keeping AI chatbot database actions safe from raw LLM-generated queries',
        impact: 'Free-form query generation could expose other users’ bookings or mutate unauthorized rows.',
        resolution:
          'Scoped Gemini to 5 explicit PHP function declarations in api_chatbot.php that enforce $_SESSION["id"] ownership before mutating MySQL.',
      },
      {
        challenge: 'Running local/offline demos when SMTP credentials or API quotas hit limits',
        impact: 'Missing Gmail passwords or Gemini 429 rate limits would break booking confirmations.',
        resolution:
          'Implemented Simulation Mode in includes/mailer.php (writing to email_logs.txt) and graceful offline error handling in AI endpoints.',
      },
      {
        challenge: 'Legacy SQL interpolation and concurrency-safe seat booking',
        impact: 'Interpolated SQL queries and non-transactional seat checks need hardening before production deployment.',
        resolution:
          'Explicitly documented prepared statements, password_hash(), CSRF tokens, and SELECT ... FOR UPDATE locking in the project roadmap (Planned).',
      },
    ],
    learnings: [
      'Integrating LLM function calling cleanly by exposing narrow, session-authorized backend tools instead of raw database access.',
      'Combining Leaflet geocoding, rating-based ranking formulas, and graceful offline fallbacks in a full-stack PHP app.',
      'Identifying security and concurrency gaps honestly (SQL parameterization and seat-booking locks) during code review.',
    ],
    cardTags: ['PHP', 'MySQL', 'Google Gemini', 'Leaflet.js', 'JavaScript', 'PHPMailer'],
    previewType: 'carshare',
    previewAlt:
      'Architectural diagram preview of CarShare showing an interactive route map, Gemini AI ride assistant, and Best Match ride card.',
    liveUrl: 'https://ai-sharing-platform-production-ebdf3029.up.railway.app/',
    sourceUrl: 'https://github.com/parth150904/AI-Sharing-Platform',
  },
  {
    id: 'smart-city-web-portal',
    title: 'Smart City Web Portal',
    subtitle: 'Centralized Digital Portal & Admin Dashboard for Kalol, Gujarat',
    category: 'ACADEMIC FULL-STACK WEB APPLICATION',
    status: 'Academic Project',
    statusTone: 'neutral',
    shortDescription:
      'An academic PHP and MySQL portal for Smart City Kalol, Gujarat, offering citizen directories, job/marketing submissions, feedback, and an AdminLTE moderation dashboard.',
    overview:
      'Smart City Web Portal is an early academic/learning PHP and MySQL application built for Kalol, Gujarat. It combines a public citizen portal (places, events, government and utility service links, approved jobs/marketing listings, and feedback) with an AdminLTE 3 backend for CRUD management and listing moderation.',
    purpose:
      'Organize essential municipal information, local service portals, events, and community job/business announcements in one structured web portal managed by city administrators.',
    problem:
      'Residents often have to hunt across scattered sources to find local landmarks, upcoming events, official government/utility payment links, or verified community job notices.',
    intendedUsers:
      'Citizens of Kalol browsing city resources or submitting job/business listings, and portal administrators moderating content.',
    objectives: [
      'Present city overview, places gallery, upcoming events, and external government/utility portals in one interface.',
      'Allow registered citizens to access protected service directories, submit feedback, and post job/marketing entries.',
      'Gate public job/business visibility behind an administrator approval workflow (job_services_approved).',
      'Provide CRUD management and image uploads in an AdminLTE 3 dashboard.',
    ],
    workflow: [
      {
        step: '01',
        actor: 'Citizen',
        detail: 'Browses public pages (index.php, places.php, events.php, jobs.php) or registers/logs in.',
      },
      {
        step: '02',
        actor: 'Protected Pages',
        detail: 'Authenticated sessions unlock government_services.php, bill_services.php, and feedback.php.',
      },
      {
        step: '03',
        actor: 'Listing Submit',
        detail: 'Citizen submits a job/marketing entry via add_job.php with thumbnail upload (saved with approved = 0).',
      },
      {
        step: '04',
        actor: 'Admin Review',
        detail: 'Admin signs into /admin (AdminLTE 3), reviews pending items in manage_Job_services.php, and toggles approval.',
      },
      {
        step: '05',
        actor: 'Public Feed',
        detail: 'Approved entries (job_services_approved = 1) render dynamically on jobs.php.',
      },
    ],
    features: [
      {
        title: 'Citizen Showcase, Places & Events',
        description:
          'Home showcase with places carousel, upcoming events, latest services, plus dedicated places.php, events.php, about.php, and Kalol contact map.',
        behavior:
          'Queries sc_places and sc_events tables via procedural mysqli and renders Bootstrap 4 cards with uploaded thumbnails.',
        status: 'Implemented',
      },
      {
        title: 'Session-Gated Service Directories & Feedback',
        description:
          'Government services, utility/bill payment links, and citizen feedback submission protected by citizen login sessions.',
        behavior:
          'Reads sc_government_services, sc_bill_services, and inserts citizen comments into sc_feedback.',
        status: 'Implemented',
      },
      {
        title: 'Moderated Jobs & Marketing Board',
        description:
          'Citizens submit job or business marketing listings (add_job.php) that stay hidden until approved by an administrator.',
        behavior:
          'Inserts rows into sc_job_services with job_services_approved = 0; jobs.php filters strictly WHERE job_services_approved = 1.',
        status: 'Implemented',
      },
      {
        title: 'AdminLTE 3 CRUD & Moderation Panel',
        description:
          'Admin dashboard supporting add, list, edit, delete, and DataTables filtering for places, events, government services, bill services, jobs, and feedback.',
        behavior:
          'admin/includes/main_header.php checks $_SESSION["registration_id"] on dashboard/list/edit pages and manages thumbnails in admin/uploads/.',
        status: 'Implemented',
      },
      {
        title: 'Security & Route Consistency Hardening',
        description:
          'Code inspection verified standalone delete_*.php endpoints omit main_header.php session checks, SQL queries use direct interpolation, and passwords are stored unhashed.',
        behavior:
          'Identified honestly as an academic learning build—not production-ready; hardening items are documented in the project README.',
        status: 'Planned',
      },
    ],
    architecture: {
      description:
        'Server-rendered two-tier PHP and MySQL application separating the public Colorlib Bootstrap citizen frontend from the AdminLTE 3 /admin panel over a shared smartcity database.',
      layers: [
        {
          name: 'Citizen Frontend',
          summary: 'PHP templates styled with HTML5, CSS3/SCSS, Bootstrap 4, jQuery, Owl Carousel, and Google Maps Embed.',
        },
        {
          name: 'Admin Dashboard (/admin)',
          summary: 'AdminLTE 3 + DataTables CRUD pages, image upload handlers, and moderation controls.',
        },
        {
          name: 'Data & Media Storage',
          summary: 'MySQL/MariaDB (7 sc_* tables reconstructed in README) + local admin/uploads/ image directories.',
        },
      ],
    },
    technologies: {
      frontend: [
        { name: 'HTML5, CSS3 & Bootstrap 4', role: 'Responsive citizen pages and AdminLTE grid components' },
        { name: 'JavaScript & jQuery', role: 'Carousels, lightboxes, and DataTables table controls' },
        { name: 'AdminLTE 3 & DataTables', role: 'Administrative dashboard UI and searchable record tables' },
      ],
      backend: [
        { name: 'PHP (Procedural mysqli)', role: 'Server-rendered views, session auth, and CRUD handlers' },
      ],
      database: [
        { name: 'MySQL / MariaDB', role: 'Relational storage for places, events, services, jobs, users, and feedback' },
      ],
      integrations: [
        { name: 'Google Maps Embed', role: 'Embedded Kalol, Gujarat city map on contact.php' },
      ],
      tools: [
        { name: 'XAMPP (Apache + MySQL)', role: 'Local server setup and phpMyAdmin schema import' },
      ],
    },
    challenges: [
      {
        challenge: 'Moderating community-submitted job/business listings before public display',
        impact: 'Unreviewed submissions could publish spam or broken entries directly on the citizen board.',
        resolution:
          'Implemented a two-state approval flag (job_services_approved = 0 by default) moderated through admin/manage_Job_services.php.',
      },
      {
        challenge: 'Per-file database connections, missing .sql dump, and case-sensitivity issues',
        impact: 'Repeated mysqli_connect calls, missing SQL dump, and "smartCity" casing in index.php complicate setup on Linux.',
        resolution:
          'Reconstructed the full 7-table schema in README.md from source queries and documented exact XAMPP / casing caveats.',
      },
      {
        challenge: 'Academic-stage authentication and SQL safety gaps found during audit',
        impact: 'Standalone delete_*.php scripts lack session guards, feedback.php hardcodes user ID 1, and SQL uses string interpolation.',
        resolution:
          'Preserved honestly as known academic limitations without claiming unimplemented security fixes.',
      },
    ],
    learnings: [
      'Building complete multi-page CRUD workflows and file-upload handling in server-rendered PHP and MySQL.',
      'Separating public citizen views from admin moderation panels using shared database tables.',
      'Auditing an academic codebase to distinguish working features from production security requirements (prepared statements, hashing, auth guards).',
    ],
    cardTags: ['PHP', 'MySQL / MariaDB', 'Bootstrap 4', 'AdminLTE 3', 'DataTables', 'jQuery'],
    previewType: 'smart-city',
    previewAlt:
      'Architectural diagram preview of the Smart City Web Portal showing citizen service directories and an admin moderation dashboard layout.',
    liveUrl: '',
    sourceUrl: 'https://github.com/parth150904/smart_city',
  },
  {
    id: 'smart-auction-india',
    title: 'Smart Auction India',
    subtitle: 'SAI — Curated Online Auction Marketplace (Phase-1 Buyer Release)',
    category: 'FULL-STACK REAL-TIME MARKETPLACE',
    status: 'In Development',
    statusTone: 'blue',
    shortDescription:
      'A curated online auction platform in active development with React 19, Express 5, MongoDB, Socket.IO real-time bidding, ₹100 Razorpay EMD holds, and a role-based admin panel.',
    overview:
      'Smart Auction India (SAI) is a full-stack auction marketplace built with a React 19 + Vite frontend and a Node.js + Express 5 + Mongoose 8 backend. In the current Phase-1 codebase, Guests, Buyers, Sub-Admins, and Super-Admins operate curated auctions with live Socket.IO bidding and Razorpay EMD/order payments, while Seller self-service and document KYC remain intentionally locked for Phase 2.',
    purpose:
      'Run fair, real-time online auctions in INR paise with refundable Earnest Money Deposit (EMD) anti-spam gating, strict increment rules, and automated post-win order settlement.',
    problem:
      'Online auctions fail when bids suffer race conditions, floating-point currency rounding bugs, non-serious bidders without deposits, or unverified payment webhooks.',
    intendedUsers:
      'Registered buyers participating in curated auctions, plus Super-Admins and permission-scoped Sub-Admins managing lots, deposits, orders, and settlements.',
    objectives: [
      'Enforce exact integer-paise currency math and 7-tier Indian bid increments across live auctions.',
      'Prevent bid race conditions using optimistic CAS concurrency control and idempotency keys.',
      'Require a verified ₹100 Razorpay EMD hold before accepting bids, with automated refunds for non-winners.',
      'Provide automated Supertest + MongoMemoryServer and Vitest test coverage across core workflows.',
    ],
    workflow: [
      {
        step: '01',
        actor: 'Buyer Auth',
        detail: 'Registers with dual Email/Phone OTP or Google OAuth; authenticates via 15m JWT + httpOnly refresh cookie.',
      },
      {
        step: '02',
        actor: '₹100 EMD Gate',
        detail: 'Accepts 24h forfeiture policy and pays refundable ₹100 EMD via Razorpay (or dev sandbox mode).',
      },
      {
        step: '03',
        actor: 'Live Bidding',
        detail: 'Submits bid validated against 7-tier paise steps; optimistic CAS updates Auction and emits Socket.IO bid_update.',
      },
      {
        step: '04',
        actor: 'Settlement Jobs',
        detail: 'Auction end job creates winning Order, applies winner EMD, and triggers refunds for losing bidders.',
      },
      {
        step: '05',
        actor: 'Checkout & Admin',
        detail: 'Winner completes Razorpay checkout; webhooks verify HMAC; admins track analytics, holds, and audit logs.',
      },
    ],
    features: [
      {
        title: 'Live Socket.IO Bidding & 7-Tier Paise Increments',
        description:
          'Real-time auction bidding with masked bidder labels, outbid alerts, and automatic next-minimum step calculation.',
        behavior:
          'bidService.js validates exact integer-paise steps (₹10 to ₹10,000), enforces idempotencyKey deduplication, and broadcasts via socketService.js.',
        status: 'Implemented',
      },
      {
        title: '₹100 Earnest Money Deposit (EMD) Hold State Machine',
        description:
          'Buyers must pay a ₹100 auction-specific EMD and accept forfeiture terms before bidding.',
        behavior:
          'emdService.js enforces valid BidHold transitions (pending → paid → applied / refunded / forfeited) with Razorpay checkout or dev sandbox.',
        status: 'Implemented',
      },
      {
        title: 'Auth, Dual OTP & Express 5 Security Pipeline',
        description:
          'Supports email/phone OTP verification, Google OAuth, JWT refresh rotation, Helmet headers, CORS, and rate limiters.',
        behavior:
          'app.js captures req.rawBody for Razorpay webhooks and strips $ keys safely across Express 5 read-only req.query.',
        status: 'Implemented',
      },
      {
        title: 'Orders, Razorpay Checkout & Automated Tests',
        description:
          'Post-win order payment verification, webhook idempotency (WebhookEvent), refund/forfeiture ledgers, and Admin/Sub-Admin management UI.',
        behavior:
          'Backed by unit and Supertest + mongodb-memory-server integration tests in server/tests/ and Vitest tests in client/tests/.',
        status: 'Implemented',
      },
      {
        title: 'Live Seller Portal & Document-Based Buyer KYC',
        description:
          'Seller self-service listing creation and Phase-2 buyer KYC document verification are intentionally deferred.',
        behavior:
          'app.js explicitly mounts denySellerSelfService (/api/seller) and denyPhase2BuyerKyc (/api/verification) returning 403.',
        status: 'Planned',
      },
    ],
    architecture: {
      description:
        'Modular monorepo separating a React 19 + Vite SPA (client/) from an Express 5 + Mongoose 8 REST/Socket.IO API (server/) with background auction/settlement jobs.',
      layers: [
        {
          name: 'Client SPA (client/)',
          summary: 'React 19, Vite, React Router, AuthContext, apiClient (single-flight refresh), custom CSS tokens, and Admin pages.',
        },
        {
          name: 'Express 5 API & Middlewares',
          summary: 'Zod env config, Request ID, Express 5 input sanitizer, rate limiters, RBAC guards, and Phase-1 scope locks.',
        },
        {
          name: 'Domain Services & Background Jobs',
          summary: 'bidService, emdService, paymentService, refundService, socketService, auditService, and auction lifecycle jobs.',
        },
        {
          name: 'MongoDB & External Providers',
          summary: 'Mongoose 8 models (User, Auction, Bid, BidHold, Order, Payment, AuditLog, WebhookEvent) + Razorpay, Cloudinary, Google OAuth, SMTP/Fast2SMS.',
        },
      ],
    },
    technologies: {
      frontend: [
        { name: 'React 19 & Vite', role: 'Buyer marketplace, auction rooms, and Admin/Sub-Admin dashboards' },
        { name: 'React Router & Custom CSS', role: 'Role-protected routes and design-token styling (tokens.css)' },
      ],
      backend: [
        { name: 'Node.js & Express 5', role: 'Modular REST API, raw-body webhooks, and RBAC middleware' },
        { name: 'Socket.IO', role: 'Live bid_update broadcasts to auction rooms' },
        { name: 'Zod', role: 'Startup validation of environment configuration and scope flags' },
      ],
      database: [
        { name: 'MongoDB & Mongoose 8', role: 'Auction, Bid, BidHold, Order, Payment, and AuditLog collections' },
      ],
      integrations: [
        { name: 'Razorpay & HMAC Webhooks', role: '₹100 EMD holds, order payments, and refund processing' },
        { name: 'Google OAuth, Cloudinary, SMTP & Fast2SMS', role: 'Sign-in, auction media, and email/SMS OTP alerts' },
      ],
      tools: [
        { name: 'Vitest, Supertest & MongoMemoryServer', role: 'Automated frontend unit and backend integration test suites' },
      ],
    },
    challenges: [
      {
        challenge: 'Floating-point rounding errors and concurrent bid race conditions',
        impact: 'Decimal rupees and simultaneous bids could corrupt increment steps or overwrite higher bids.',
        resolution:
          'Standardized all money logic on integer paise (assertIntegerPaise), 7-tier step checks, idempotency keys, and optimistic CAS updates.',
      },
      {
        challenge: 'Express 5 making req.query read-only for legacy NoSQL sanitizers',
        impact: 'Traditional express-mongo-sanitize middleware fails when reassigning req.query in Express 5.',
        resolution:
          'Implemented custom Express 5–compatible input sanitization in server/src/middlewares/sanitizeInput.js.',
      },
      {
        challenge: 'Scoping Phase-1 buyer stability while keeping Phase-2 seller/KYC safe',
        impact: 'Incomplete seller or KYC flows could expose half-built endpoints in initial release.',
        resolution:
          'Locked scope via env flags (SELLER_SELF_SERVICE_ENABLED=false, BUYER_KYC_PHASE_2_ENABLED=false) and explicit 403 boundary middlewares.',
      },
    ],
    learnings: [
      'Enforcing financial state machines (BidHold transitions, integer-paise math, and webhook replay protection) in Node.js.',
      'Combining REST APIs, Socket.IO room broadcasts, and MongoDB CAS updates for deterministic real-time bidding.',
      'Writing automated integration tests with Supertest and mongodb-memory-server to verify payment, bid, and admin flows.',
    ],
    cardTags: ['React 19', 'Express 5', 'MongoDB', 'Socket.IO', 'Razorpay', 'Zod'],
    previewType: 'smart-auction',
    previewAlt:
      'Architectural diagram preview of Smart Auction India showing auction lot cards, live bid state, and EMD status.',
    liveUrl: '',
    sourceUrl: 'https://github.com/parth150904/SAI',
  },
];
