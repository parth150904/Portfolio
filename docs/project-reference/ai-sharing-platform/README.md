# CarShare — AI-Powered Peer-to-Peer Ride-Sharing Platform

![PHP](https://img.shields.io/badge/PHP-7.4%2B%20%2F%208.x-777BB4?style=flat-square&logo=php&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-MariaDB-4479A1?style=flat-square&logo=mysql&logoColor=white)
![Gemini AI](https://img.shields.io/badge/Google%20Gemini-Function%20Calling-4285F4?style=flat-square&logo=google&logoColor=white)
![Leaflet](https://img.shields.io/badge/Leaflet.js-OpenStreetMap-199900?style=flat-square&logo=leaflet&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

**CarShare** is a full-stack peer-to-peer carpooling and ride-sharing web application that connects drivers with empty seats to passengers traveling along the same route. Built with **PHP**, **MySQL**, **Leaflet.js**, **PHPMailer**, and **Google Gemini AI**, it combines core ride-booking workflows with conversational AI booking, AI fare estimation, interactive route mapping, smart match ranking, peer reviews, and an admin moderation console.

---

## Table of Contents

- [Project Highlights](#project-highlights)
- [Core Features](#core-features)
- [AI & Smart Algorithms](#ai--smart-algorithms)
- [Tech Stack](#tech-stack)
- [System Architecture & Directory Structure](#system-architecture--directory-structure)
- [Database Schema](#database-schema)
- [Local Setup (XAMPP)](#local-setup-xampp)
- [Architecture Highlights & Future Roadmap](#architecture-highlights--future-roadmap)
- [License](#license)

---

## Project Highlights

- **End-to-End Ride Lifecycle:** Covers user registration, hosting rides with route waypoints, real-time ride search, seat reservation, driver confirmation/cancellation, email receipts, and post-ride ratings.
- **Function-Calling AI Assistant:** A floating multilingual Gemini chatbot (`user/api_chatbot.php`) that invokes server-side database tools to search rides, create ride offers, book seats, inspect bookings, and cancel reservations via natural language.
- **AI Fair-Price Estimator:** Predicts per-seat pricing in INR (`user/api_fare_estimator.php`) based on route distance and typical Indian fuel/mileage assumptions.
- **Interactive Route Mapping:** Live geocoding and turn-by-turn route rendering using **Leaflet.js**, **Leaflet Routing Machine**, and **OpenStreetMap Nominatim**.
- **Smart Match Ranking:** Scores and highlights the **Best Match** ride using driver ratings, review volume, and fare (`user/ride_serch.php`).
- **Role-Based Experience & Admin Console:** Unified passenger/driver dashboard (`user/profile-page.php`) plus a dedicated admin panel (`admin/dashboard.php`) for platform analytics, user/ride/booking management, review moderation, and support ticket resolution.

---

## Core Features

### Passenger & Driver Experience (`/user`)
- **Authentication & Profiles:** Session-based registration (`user/user-reg.php`), login (`user/login.php`), and profile editing (`user/edit.php`).
- **Unified Tabbed Dashboard (`user/profile-page.php`):**
  - **Your Booking (`your_booking.php`):** View booked rides, driver contact details, approval status (`Pending` / `Confirmed`), cancel bookings, or rate confirmed drivers.
  - **Your Car (`your_car.php`):** Track hosted rides, seat occupancy (`booked / total`), and cancel hosted rides.
  - **Requests (`req.php`):** Approve (`Yes`) or reject (`No`) incoming passenger seat requests.
  - **Confirmed (`confirmed.php`):** View all confirmed passengers and submit passenger ratings.
- **Interactive Ride Hosting (`user/add_ride.php`):** Enter start, optional `via` waypoint, and destination cities with debounced geocoding (`1.5s`), map preview, vehicle category (`Auto`, `Micro`, `Mini`, `Prime Sedan`, `Prime Play`, `Prime SUV`), schedule, capacity, and AI fare suggestion.
- **Ride Discovery & Booking (`user/ride.php`, `user/confirm_ride.php`):** Filter rides by origin, destination, date, departure time, and required seats; view the route map and complete booking with an animated confirmation overlay and automatic email receipt.
- **Peer Reviews & Support (`user/rate_user.php`, `user/support.php`):** 5-star rating and review system (with duplicate review checks per ride/user pair) and an integrated support ticketing system.

### Automated Notifications (`/includes/mailer.php`)
- Uses **PHPMailer** via Gmail SMTP (`smtp.gmail.com:587`, STARTTLS) to send formatted HTML booking receipts containing route, date, time, seats booked, total fare, and driver contact info.
- Automatically falls back to **Simulation Mode** (writing receipts to `email_logs.txt`) when `SMTP_PASSWORD` is left blank in `.env` for offline/local demos.

### Admin Console (`/admin`)
- **Analytics Dashboard (`admin/dashboard.php`):** Displays live counts for registered users, published rides, bookings, reviews, and open support tickets.
- **Platform Management:** Manage users (`manage-users.php`), monitor/delete rides (`car_ride.php`), monitor/delete bookings (`booked_ride.php`), moderate reviews (`manage_reviews.php`), and resolve/delete support tickets (`support.php`).

---

## AI & Smart Algorithms

### 1. Multilingual Function-Calling Chatbot (`user/api_chatbot.php`)
The floating chat widget (`user/chatbot.php`) maintains multi-turn conversation history in `$_SESSION['chat_history']` and connects to the Gemini API (`gemini-3.6-flash`) with 5 declared server-side tools:

| Tool Name | Purpose |
| --- | --- |
| `get_user_bookings` | Retrieves the logged-in user's current ride bookings |
| `cancel_booking` | Cancels a booking owned by the logged-in user (after confirmation) |
| `search_available_rides` | Queries available rides between two cities (excluding the user's own rides) |
| `book_a_ride` | Inserts a booking into `ride_book` and triggers an email confirmation |
| `add_new_ride` | Publishes a new ride offer into `car_ride` |

The system prompt instructs the assistant to reply in the user's language (e.g., English, Hindi, Gujarati) and enforce confirmation steps before mutating bookings.

### 2. AI Fare Estimator (`user/api_fare_estimator.php`)
Accepts `origin` and `destination` via AJAX `POST` and prompts Gemini to return a structured JSON payload (`estimated_price` in INR and a brief `reason`), allowing drivers to auto-populate fair pricing with one click.

### 3. Smart Ride Match Scoring (`user/ride_serch.php`)
Search results automatically exclude the current user's own rides (`owner != '$user_id'`), subtract already booked seats from total capacity, and rank rides in descending order using:

```php
$score = ($avg_rating * 10) + min($total_rev, 10) - ($r_data['ppc'] / 100);
```

The highest-scoring result is highlighted at the top with a **Smart Ride Recommendation — Best Match** banner.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | HTML5, CSS3 (custom design system in `assets/css/`), JavaScript, jQuery, Material Icons, DM Sans & Space Grotesk fonts |
| **Mapping & Geocoding** | Leaflet.js `1.9.4`, Leaflet Routing Machine, OpenStreetMap tiles & Nominatim Geocoding API |
| **Backend** | PHP (mysqli, cURL, session-based authentication) |
| **Database** | MySQL / MariaDB (`car_ride` database) |
| **AI Services** | Google Gemini API (`gemini-3.6-flash` via REST + Function Calling) |
| **Email** | PHPMailer (Gmail SMTP with local log simulation fallback) |

---

## System Architecture & Directory Structure

```text
carshare/
├── index.php                       # Public landing page
├── config.php                      # MySQL connection & timezone (Asia/Kolkata)
├── car_ride.sql                    # Core database schema & seed data
├── sync.sql                        # Utility query to sync ride counts per city
├── DESIGN_SYSTEM.md                # Brand palette & CSS token guidelines
├── .env                            # API keys & SMTP credentials (git-ignored)
├── assets/
│   ├── css/
│   │   ├── carshare.css            # Landing page & design-system variables
│   │   ├── dashboard.css           # User & admin dashboard styling
│   │   └── auth.css                # Login & registration styling
│   ├── img/                        # Logos, favicons, profile & city assets
│   └── js/                         # Core & plugin JS (jQuery, etc.)
├── includes/
│   ├── mailer.php                  # Booking receipt email wrapper + simulation mode
│   └── PHPMailer/                  # PHPMailer library
├── user/
│   ├── login.php / user-reg.php    # User authentication & registration
│   ├── profile-page.php            # Unified tabbed dashboard
│   ├── edit.php / logout.php       # Profile settings & session logout
│   ├── add_ride.php                # Host ride form + Leaflet map + AI fare suggest
│   ├── ride.php / ride_serch.php   # Ride search UI & Smart Match ranking endpoint
│   ├── confirm_ride.php            # Booking flow, map preview & email trigger
│   ├── your_booking.php            # Passenger bookings tab (AJAX)
│   ├── your_car.php                # Driver hosted rides tab (AJAX)
│   ├── req.php / confirmed.php     # Booking request approvals & confirmed rides
│   ├── rate_user.php               # 5-star peer rating & review form
│   ├── support.php                 # User support ticket submission & history
│   ├── chatbot.php                 # Floating AI chat widget UI
│   ├── api_chatbot.php             # Gemini function-calling backend
│   └── api_fare_estimator.php      # Gemini fare suggestion endpoint
└── admin/
    ├── index.php / logout.php      # Admin authentication
    ├── dbconnection.php            # Admin MySQL connection
    ├── dashboard.php               # Platform KPI analytics
    ├── manage-users.php            # User directory & moderation
    ├── car_ride.php                # Published rides monitor
    ├── booked_ride.php             # Bookings monitor
    ├── manage_reviews.php          # Review moderation
    └── support.php                 # Support ticket resolution
```

---

## Database Schema

The core schema is defined in [`car_ride.sql`](car_ride.sql):

| Table | Purpose | Key Columns |
| --- | --- | --- |
| `users` | Stores passenger, driver, and admin accounts | `id`, `name`, `email`, `mo_num`, `gender`, `pass`, `pro_img`, `type`, `reg_time` |
| `car_ride` | Stores published ride offers | `r_id`, `owner`, `city`, `r_from`, `r_via`, `r_to`, `ride_type`, `ppc`, `seat`, `start_time`, `end_time`, `date`, `add_time` |
| `ride_book` | Links passengers (`book_by`) to rides (`ride_id`) | `b_id`, `book_by`, `ride_id`, `person`, `conform`, `booking_time` |
| `city` | Tracks supported cities and ride counts (`sync.sql`) | `city`, `rides` |

Additionally, the review and support modules use two relational tables:

| Table | Purpose | Columns Used in Code |
| --- | --- | --- |
| `reviews` | Stores 5-star ratings and comments per ride | `review_id`, `ride_id`, `reviewer_id`, `reviewee_id`, `rating`, `comment`, `created_at` |
| `support_tickets` | Stores user support inquiries and resolution state | `id`, `user_id`, `subject`, `message`, `status` (`Open` / `Resolved`), `created_at` |

---

## Local Setup (XAMPP)

1. **Clone or Place Project in Web Root**
   Place the repository inside your XAMPP `htdocs` directory:
   ```text
   C:\xampp\htdocs\carshare
   ```
2. **Start Apache & MySQL**
   Open the XAMPP Control Panel and start **Apache** and **MySQL**.
3. **Import the Database**
   - Open `http://localhost/phpmyadmin`.
   - Create a database named `car_ride`.
   - Import [`car_ride.sql`](car_ride.sql).
   - If `reviews` and `support_tickets` are not yet in your local database, create them:
     ```sql
     CREATE TABLE IF NOT EXISTS reviews (
       review_id INT AUTO_INCREMENT PRIMARY KEY,
       ride_id INT NOT NULL,
       reviewer_id INT NOT NULL,
       reviewee_id INT NOT NULL,
       rating INT NOT NULL,
       comment TEXT,
       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
     );

     CREATE TABLE IF NOT EXISTS support_tickets (
       id INT AUTO_INCREMENT PRIMARY KEY,
       user_id INT NOT NULL,
       subject VARCHAR(255) NOT NULL,
       message TEXT NOT NULL,
       status VARCHAR(20) NOT NULL DEFAULT 'Open',
       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
     );
     ```
4. **Verify Database Config & Environment Variables (`.env`)**
   - Default local MySQL settings (`localhost`, user `root`, empty password, database `car_ride`) are configured in [`config.php`](config.php) and [`admin/dbconnection.php`](admin/dbconnection.php).
   - Create a `.env` file in the project root (ignored by Git):
   ```env
   GEMINI_API_KEY=your_google_gemini_api_key
   SMTP_EMAIL=your_gmail_address@gmail.com
   SMTP_PASSWORD=your_gmail_app_password
   ```
   > **Note:** Leaving `SMTP_PASSWORD` empty activates email simulation mode, logging confirmation receipts to `email_logs.txt` instead of sending live emails.
5. **Run the Application**
   - User portal: `http://localhost/carshare/`
   - Admin portal: `http://localhost/carshare/admin/`

---

## Architecture Highlights & Future Roadmap

### Key Design Decisions
- **Scoped LLM Function Calling:** Instead of allowing an LLM to generate raw SQL, `user/api_chatbot.php` exposes 5 strictly scoped PHP function handlers (`search_available_rides`, `book_a_ride`, `cancel_booking`, `get_user_bookings`, `add_new_ride`) that enforce session ownership (`$_SESSION['id']`) before reading or mutating MySQL state.
- **Graceful Degradation:** Both the Gemini API integrations (handling HTTP `429` rate limits cleanly) and the PHPMailer wrapper (`email_logs.txt` simulation fallback when SMTP credentials are omitted) continue working smoothly during offline or rate-limited local demos.
- **Consistent UI Token System:** Styles across the landing page and dashboards share a unified custom CSS token palette documented in [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md).

### Planned Production Hardening
- **Prepared Statements & Password Hashing:** Migrate remaining interpolated `mysqli_query` calls and legacy template plain-text password checks to parameterized `mysqli_prepare` statements and `password_hash()` / `password_verify()`.
- **Concurrency-Safe Seat Booking:** Wrap seat availability checks and `ride_book` inserts inside a MySQL transaction (`SELECT ... FOR UPDATE`) to prevent overbooking race conditions.
- **CSRF & Transport Security:** Add CSRF tokens to state-changing forms/AJAX endpoints and enforce SSL certificate verification (`CURLOPT_SSL_VERIFYPEER`) in production.

---

## License

UI foundation includes assets originally licensed under the MIT License ([LICENSE.md](LICENSE.md)).
