# Interview Demo Guide (`DEMO_GUIDE.md`)

Use this guide during recruiter calls or technical interviews to walk through the portfolio and each showcased project smoothly, safely, and honestly.

---

## General Free-Tier Hosting Tips

- **Render Free Cold Starts:** Backends hosted on Render Free sleep after ~15 minutes of inactivity and take ~30–50 seconds to wake on the first request. Mention this proactively when opening WhatTheMenu or Smart Auction India, or open the backend health link 1 minute before the interview starts.
- **No Real Payments / Secrets:** Never enter real cards or live Razorpay keys during demos; use Razorpay Test Mode or built-in Dev Sandbox flows only.
- **Keep Admin Credentials Private:** Do not paste super-admin passwords into public GitHub READMEs or public UI text. Use dedicated demo buyer/citizen accounts during live walkthroughs.

---

## 1. Personal Portfolio (2 Minutes)
1. **Hero & Positioning:** Show `Full-Stack Developer | AI Application Builder`, Computer Engineering positioning, and toggle `Static View` ↔ `3D Scene` to demonstrate accessibility (`prefers-reduced-motion`).
2. **About & Interviewer Snapshot:** Point out Silver Oak University (`Computer Engineering`, `Fresher`), core strengths, and one-click `GitHub`, `LinkedIn`, `Email`, and `Download Resume`.
3. **Featured Case Studies:** Click `View Project Details` on any project to walk through Problem → Workflow → Features (`Implemented` vs `Planned`) → Architecture → Challenges → Learnings.

---

## 2. WhatTheMenu — QR Restaurant Ordering System (3–4 Minutes)
1. **Customer Flow:** Open the public storefront, navigate to a seeded demo café QR menu (`/:cafeId/menu`), filter Veg/Non-Veg items, add items to cart, and place a counter or Razorpay Test Mode order.
2. **Real-Time Kitchen Queue:** Open the Café Owner portal in a second tab (`socket.io` connected) to show the new order arriving instantly with an atomic IST daily token, then transition `new → accepted → preparing → ready → completed`.
3. **Engineering Highlight:** Explain `orderStateMachine.js` (preventing cancelled orders from accepting payments) and `paymentReconciliationCron.js` (recovering abandoned Razorpay callbacks).

---

## 3. CarShare — AI-Powered Peer-to-Peer Ride-Sharing Platform (3 Minutes)
1. **Ride Hosting & Maps:** Sign in as a demo user, open `add_ride.php`, type origin/via/destination cities to show debounced OpenStreetMap Nominatim geocoding + Leaflet route rendering, and click **AI Fare Estimate** (`api_fare_estimator.php`).
2. **Smart Match Search:** Search rides (`ride.php` → `ride_serch.php`) and explain the Best Match ranking formula (`rating * 10 + min(reviews, 10) - price/100`).
3. **Gemini Function-Calling Chatbot:** Open the floating chat widget and ask in plain English (or Hindi/Gujarati) to find or book a ride, highlighting that `api_chatbot.php` restricts Gemini to 5 session-scoped PHP tools rather than raw SQL.
4. **Email Simulation:** Note that when SMTP is disabled for free demos, confirmation receipts log safely to `email_logs.txt` without blocking the booking flow.

---

## 4. Smart City Web Portal — Academic Project (2–3 Minutes)
1. **Honest Framing:** Introduce this as an early academic PHP & MySQL project built for Kalol, Gujarat.
2. **Citizen Portal:** Walk through city overview, places gallery, events, protected government/utility directories, and submitting a sample job/marketing listing (`add_job.php`).
3. **Moderation Flow:** Show how newly submitted listings remain hidden (`job_services_approved = 0`) until an admin approves them in the AdminLTE 3 dashboard (`manage_Job_services.php`), and discuss the security hardening fixes verified before hosting.

---

## 5. Smart Auction India — In Development (3 Minutes)
1. **Honest Scope:** Explain that this is an active Phase-1 buyer-only release (`SELLER_SELF_SERVICE_ENABLED=false`, `BUYER_KYC_PHASE_2_ENABLED=false` enforced at the API boundary).
2. **Buyer Demo Account:** Seeded via `server/src/scripts/seedDemoBuyer.js` (`buyer.demo@smartauctionindia.test` / `BuyerDemo@2026` — override password via env in production).
3. **₹100 EMD & Live Bidding:** Show paying the refundable ₹100 EMD hold (Razorpay Test / Dev Sandbox), then placing a bid validated in integer paise (`bidService.js`) with optimistic CAS concurrency and real-time Socket.IO `bid_update` broadcast.
