# Environment Variables Reference (Placeholders Only)

> **Security Rule:** Never commit real secrets, passwords, API keys, or connection strings to Git. Add real values only inside your hosting provider's dashboard (Vercel, Render, Railway, InfinityFree).

---

## 1. Personal Portfolio (`c:\Portfolio`)

No production environment variables required (100% static frontend).

---

## 2. WhatTheMenu (`codifires/WhatTheMenu`)

### Frontend (`frontend/.env` on Vercel Hobby)
```env
VITE_API_URL=https://your-whatthemenu-backend.onrender.com/api
VITE_SOCKET_URL=https://your-whatthemenu-backend.onrender.com
```

### Backend (`backend/.env` on Render Free)
```env
NODE_ENV=production
PORT=5000
TRUST_PROXY=1
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/whatthemenu?retryWrites=true&w=majority
JWT_SECRET=<generate-random-secret-min-32-chars>
FRONTEND_URL=https://whats-on-the-menu.vercel.app
ALLOWED_ORIGINS=https://whats-on-the-menu.vercel.app

# Razorpay Test Mode ONLY (never live keys for public portfolio demo)
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxxx
RAZORPAY_KEY_SECRET=xxxxxxxxxxxxxxxxxxxxxxxx
RAZORPAY_WEBHOOK_SECRET=xxxxxxxxxxxxxxxxxxxxxxxx

# Cloudinary Free Plan (persistent menu images)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Optional SMTP (leave blank if email disabled in demo)
SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
```

---

## 3. CarShare (`parth150904/AI-Sharing-Platform`)

### Server Environment (`.env` / Railway / PHP Environment)
```env
DB_HOST=your-mysql-host
DB_PORT=3306
DB_DATABASE=car_ride
DB_USERNAME=your_db_username
DB_PASSWORD=your_db_password

# Server-side ONLY (never expose in client JS)
GEMINI_API_KEY=your_google_gemini_api_key

# Optional SMTP (leave SMTP_PASSWORD blank to enable safe local email_logs.txt simulation mode)
SMTP_EMAIL=
SMTP_PASSWORD=
```

---

## 4. Smart City Web Portal (`parth150904/smart_city`)

### Server Configuration (InfinityFree Control Panel / `includes/db.php`)
```env
DB_HOST=sqlXXX.infinityfree.com
DB_DATABASE=epiz_XXXXXXX_smartcity
DB_USERNAME=epiz_XXXXXXX
DB_PASSWORD=your_infinityfree_db_password
```

---

## 5. Smart Auction India (`c:\SAI` / `parth150904/SAI`)

### Frontend (`client/.env` on Vercel Hobby)
```env
VITE_API_BASE_URL=https://your-sai-backend.onrender.com
VITE_GOOGLE_CLIENT_ID=
VITE_RECAPTCHA_SITE_KEY=
```

### Backend (`server/.env` on Render Free — verified via `server/src/config/env.js`)
```env
NODE_ENV=production
PORT=3000
FRONTEND_URL=https://your-sai-frontend.vercel.app

# Phase-1 Scope Locks (Zod validation requires both to remain false)
SELLER_SELF_SERVICE_ENABLED=false
BUYER_KYC_PHASE_2_ENABLED=false

# MongoDB Atlas Free M0
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/sai_demo?retryWrites=true&w=majority

# Mandatory >= 32-character secrets in production (fail-closed if shorter)
JWT_ACCESS_SECRET=<random-secret-at-least-32-characters>
JWT_REFRESH_SECRET=<random-secret-at-least-32-characters>
ADMIN_JWT_ACCESS_SECRET=<random-secret-at-least-32-characters>

# Optional Payment / Media / Auth Boundaries (Test/Sandbox ONLY; leave blank for Dev Sandbox EMD)
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
RAZORPAY_WEBHOOK_SECRET=
GOOGLE_CLIENT_ID=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
SMTP_FROM=no-reply@smartauctionindia.example
FAST2SMS_API_KEY=

# Optional D-004 Integer-Paise Pricing Policy (returns 503 on checkout pricing if unset)
PRICING_BUYERS_PREMIUM_BPS=0
PRICING_GST_BPS=0
PRICING_SHIPPING_PAISE=0
```
