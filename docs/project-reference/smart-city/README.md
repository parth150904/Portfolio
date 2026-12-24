# Smart City Web Portal

A full-stack **PHP & MySQL** web application designed as a centralized digital portal for a smart city (**Kalol, Gujarat**). It pairs a **public citizen-facing portal** (city places, upcoming events, government & utility bill service directories, local jobs/marketing board, and citizen feedback) with an **AdminLTE-powered administration dashboard** for content management and user-submission moderation.

---

## Table of Contents

- [Key Features](#key-features)
- [Architecture & Moderation Workflow](#architecture--moderation-workflow)
- [Screenshots](#screenshots)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Local Setup (XAMPP)](#local-setup-xampp)
- [Database Schema (Reconstructed from Source)](#database-schema-reconstructed-from-source)
- [Known Limitations & Engineering Improvements](#known-limitations--engineering-improvements)

---

## Key Features

### Citizen Portal
- **Home Showcase (`index.php`):** Displays a city banner, core pillars (*Information*, *Marketing*, *Job*), a popular places carousel, upcoming events, and the latest 4 government services.
- **City Information & Map (`about.php`, `contact.php`):** Overview of the Smart City initiative plus an embedded Google Map and contact details for Kalol, Gujarat.
- **Places Gallery (`places.php`):** Browse local landmarks and public places stored in `sc_places`.
- **Events Directory (`events.php`):** Lists upcoming city events with formatted dates, descriptions, and thumbnails from `sc_events`.
- **Government & Utility Bill Services (`government_services.php`, `bill_services.php`):** Session-protected directories linking citizens to official portals (e.g., Aadhaar, Voter ID, DigiLocker, Ayushman Card, water/gas/telecom/FASTag bill services).
- **Jobs & Business Marketing (`jobs.php`, `add_job.php`):** Browse admin-approved job and marketing listings; logged-in users see an **Add Job** navigation option to submit new openings with thumbnails for review.
- **Citizen Authentication & Feedback (`user_register.php`, `user_login.php`, `logout.php`, `feedback.php`):** Citizen registration/login backed by `sc_user_registration` and PHP sessions, plus authenticated feedback submission (`sc_feedback`).

### Admin Panel (`/admin`)
- **Admin Authentication (`admin/login.php`, `admin/register.php`, `admin/logout.php`):** AdminLTE dashboard where `admin/includes/main_header.php` enforces `$_SESSION['registration_id']` on dashboard, list, add, and edit views (note: standalone `delete_*.php` handlers omit this check—see [Known Limitations](#known-limitations--engineering-improvements)).
- **Content Management (CRUD):** Add, list, edit, and delete records with image uploads saved under `admin/uploads/` for:
  - **Bill Services** (`add_bill_services.php`, `manage_bill_services.php`, `edit_bill_services.php`, `delete_bill_services.php`)
  - **Government Services** (`add_government_services.php`, `manage_government_services.php`, `edit_government_services.php`, `delete_government_services.php`)
  - **Events** (`add_events.php`, `manage_events.php`, `edit_events.php`, `delete_events.php`)
  - **Places** (`add_places.php`, `manage_places.php`, `edit_places.php`, `delete_places.php`)
- **Job / Marketing Moderation (`admin/manage_Job_services.php`, `admin/edit_job_services.php`, `admin/delete_job_services.php`):** Review citizen-submitted job/marketing entries and toggle `job_services_approved` (`Yes` / `No`) before they appear on the public `jobs.php` page.
- **Feedback Review (`admin/manage_feedback.php`):** DataTable view of submitted citizen feedback messages and timestamps.

---

## Architecture & Moderation Workflow

The application uses a **server-rendered two-tier architecture** (PHP with procedural `mysqli` + MySQL/MariaDB) separated into a public citizen frontend and a role-isolated `/admin` backend sharing the same `smartcity` database and `admin/uploads/` media storage.

A key workflow is the **moderation gate** for citizen-submitted job and marketing listings:

```mermaid
flowchart LR
    A["Citizen submits listing (add_job.php)"] --> B["Upload thumb to admin/uploads/job_services/"]
    B --> C["Insert into sc_job_services (job_services_approved = 0)"]
    C --> D["Admin reviews in admin/manage_Job_services.php"]
    D -->|Approve = 1 via edit_job_services.php| E["Visible on public jobs.php"]
    D -->|Unapproved = 0 or Deleted| F["Hidden from public jobs.php"]
```

---

## Screenshots

Captured views from [`admin/ss/`](admin/ss/):

| Home | Places |
| :---: | :---: |
| ![Home](admin/ss/front_home.png) | ![Places](admin/ss/front_places.png) |

| Events | Government Services |
| :---: | :---: |
| ![Events](admin/ss/front_event.png) | ![Government Services](admin/ss/front_government%20sevices.png) |

| Bill Services | Citizen Feedback |
| :---: | :---: |
| ![Bill Services](admin/ss/front_bill%20services.png) | ![Feedback](admin/ss/front_feedback.png) |

---

## Tech Stack

- **Backend:** PHP (procedural `mysqli`, PHP `$_SESSION` authentication, file uploads via `move_uploaded_file`)
- **Database:** MySQL / MariaDB (`smartcity`)
- **Citizen Frontend:** HTML5, CSS3/SCSS, Bootstrap 4, jQuery, Owl Carousel, Magnific Popup (built on the Colorlib Education template)
- **Admin Dashboard:** AdminLTE 3, Bootstrap 4, DataTables, Font Awesome
- **External Embeds:** Google Maps Embed (`contact.php`), Google Fonts

---

## Project Structure

```text
smart_city/
├── index.php                    # Home page (places, events, latest govt services)
├── about.php                    # Smart City overview
├── places.php                   # City places gallery
├── events.php                   # Upcoming events list
├── government_services.php      # Auth-gated government service links
├── bill_services.php            # Auth-gated utility/bill payment links
├── jobs.php                     # Public approved jobs & marketing board
├── add_job.php                  # Citizen job/marketing submission form
├── feedback.php                 # Auth-gated citizen feedback form
├── contact.php                  # Embedded Kalol map & contact info
├── user_register.php            # Citizen registration
├── user_login.php               # Citizen login
├── logout.php                   # Citizen session destroy
├── includes/                    # Shared frontend header, navbar, and footer
├── css/, scss/, js/, fonts/, img/  # Frontend styles, scripts, and images
├── admin/
│   ├── index.php                # Admin dashboard home
│   ├── login.php, register.php, logout.php  # Admin authentication
│   ├── add_*.php, manage_*.php, edit_*.php, delete_*.php  # CRUD & moderation pages
│   ├── includes/                # AdminLTE header (auth guard), sidebar, navbar, JS/footer
│   ├── uploads/                 # Uploaded thumbnails (places, events, bill_services, government_services, job_services)
│   ├── ss/                      # Frontend UI screenshots
│   └── dist/, plugins/, build/  # AdminLTE assets and vendor plugins
└── (Legacy / Template Artifacts)
    ├── henil/                   # Earlier admin login/register/template experiments
    ├── login_page/, login_page1/  # Standalone login UI prototypes
    ├── Education - Doc/         # Original Colorlib template documentation
    └── mail.php                 # Unused template mailer script
```

---

## Local Setup (XAMPP)

### Prerequisites
- [XAMPP](https://www.apachefriends.org/) (Apache + PHP + MySQL/MariaDB)

### Steps
1. **Place the project in XAMPP's web root:**
   Copy or clone this folder into `C:\xampp\htdocs\smart_city` (so it is served at `http://localhost/smart_city/`).
2. **Start services:**
   Open the **XAMPP Control Panel** and start **Apache** and **MySQL**.
3. **Create the database and tables:**
   Open phpMyAdmin (`http://localhost/phpmyadmin`), create a database named `smartcity`, and run the SQL statements in [Database Schema (Reconstructed from Source)](#database-schema-reconstructed-from-source) below.
   > **Note for Linux/macOS (case-sensitive MySQL):** `index.php` connects to `"smartCity"` while all other PHP files connect to `"smartcity"`. On Windows/XAMPP this resolves to the same database; on case-sensitive MySQL servers, update `index.php` line 3 to `"smartcity"`.
4. **Verify upload directories:**
   Ensure `admin/uploads/` subdirectories (`places`, `events`, `bill_services`, `government_services`, `job_services`) exist and are writable by Apache/PHP.
5. **Open the application:**
   - **Citizen Portal:** `http://localhost/smart_city/`
   - **Admin Panel:** `http://localhost/smart_city/admin/` (register an admin account at `admin/register.php` or sign in at `admin/login.php`).

---

## Database Schema (Reconstructed from Source)

> **Important:** No `.sql` dump file is included in this repository. The schema below was **reconstructed directly from the SQL queries and form handlers** across the PHP files so the project can be run locally.

```sql
CREATE DATABASE IF NOT EXISTS smartcity;
USE smartcity;

-- Admin accounts (admin/register.php, admin/login.php)
CREATE TABLE sc_registration (
  registration_id INT AUTO_INCREMENT PRIMARY KEY,
  registration_name VARCHAR(255) NOT NULL,
  registration_email VARCHAR(255) NOT NULL UNIQUE,
  registration_password VARCHAR(255) NOT NULL
);

-- Citizen accounts (user_register.php, user_login.php)
CREATE TABLE sc_user_registration (
  user_registration_id INT AUTO_INCREMENT PRIMARY KEY,
  user_registration_name VARCHAR(255) NOT NULL,
  user_registration_email VARCHAR(255) NOT NULL UNIQUE,
  user_registration_password VARCHAR(255) NOT NULL
);

-- City places (places.php, admin/*_places.php)
CREATE TABLE sc_places (
  places_id INT AUTO_INCREMENT PRIMARY KEY,
  places_title VARCHAR(255) NOT NULL,
  places_thumb VARCHAR(255) NOT NULL
);

-- City events (events.php, admin/*_events.php)
CREATE TABLE sc_events (
  events_id INT AUTO_INCREMENT PRIMARY KEY,
  events_title VARCHAR(255) NOT NULL,
  events_description TEXT NOT NULL,
  events_thumb VARCHAR(255) NOT NULL,
  events_date VARCHAR(100) NOT NULL
);

-- Government services (government_services.php, admin/*_government_services.php)
CREATE TABLE sc_government_services (
  government_services_id INT AUTO_INCREMENT PRIMARY KEY,
  government_services_title VARCHAR(255) NOT NULL,
  government_services_description TEXT NOT NULL,
  government_services_thumb VARCHAR(255) NOT NULL,
  government_services_link VARCHAR(500) NOT NULL
);

-- Utility & bill services (bill_services.php, admin/*_bill_services.php)
CREATE TABLE sc_bill_services (
  bill_services_id INT AUTO_INCREMENT PRIMARY KEY,
  bill_services_title VARCHAR(255) NOT NULL,
  bill_services_description TEXT NOT NULL,
  bill_services_thumb VARCHAR(255) NOT NULL,
  bill_services_link VARCHAR(500) NOT NULL
);

-- Citizen-submitted jobs & marketing listings (add_job.php, jobs.php, admin/*_job_services.php)
CREATE TABLE sc_job_services (
  job_services_id INT AUTO_INCREMENT PRIMARY KEY,
  job_services_description TEXT NOT NULL,
  job_services_thumb VARCHAR(255) NOT NULL,
  job_services_about VARCHAR(100) NOT NULL,
  job_services_approved TINYINT(1) NOT NULL DEFAULT 0
);

-- Citizen feedback (feedback.php, admin/manage_feedback.php)
CREATE TABLE sc_feedback (
  feedback_id INT AUTO_INCREMENT PRIMARY KEY,
  user_registration_id INT NOT NULL,
  feedback_message TEXT NOT NULL,
  feedback_time TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

---

## Known Limitations & Engineering Improvements

This project was built as an early academic/learning PHP application. If extending it for production, the following areas are clear priorities:

1. **Centralized Database Configuration:** Each PHP file currently creates its own `mysqli_connect("localhost", "root", "", "smartcity")` connection. Extracting a single `includes/db.php` (reading from environment variables) would eliminate duplication and fix the `smartCity` casing mismatch in `index.php`.
2. **SQL Injection Prevention:** Queries currently interpolate `$_POST` and `$_GET` variables directly into SQL strings; migrating to `mysqli` prepared statements (or PDO) is essential.
3. **Password Hashing:** `user_register.php`, `user_login.php`, `admin/register.php`, and `admin/login.php` store and compare plaintext passwords; these should use `password_hash()` and `password_verify()`.
4. **Session & Route Consistency:**
   - `feedback.php` currently inserts a hardcoded `user_registration_id = 1` instead of `$_SESSION['user_registration_id']`.
   - `add_job.php` is hidden in the navbar when logged out, but lacks a server-side `$_SESSION['user_registration_id']` redirect guard at the top of the file.
   - The five `admin/delete_*.php` endpoints (`delete_bill_services.php`, `delete_government_services.php`, `delete_events.php`, `delete_places.php`, `delete_job_services.php`) do not include `admin/includes/main_header.php` or check `$_SESSION['registration_id']`, leaving GET-based deletes unauthenticated.
   - In `admin/includes/left_sidebar.php`, the parent accordion links (`manage_job_services.php`, `manage_Government_services.php`, `manage_plkaces.php`) have casing/typo mismatches while submenu links match disk filenames; additionally, `admin/edit_job_services.php` and `admin/delete_job_services.php` redirect to lowercase `manage_job_services.php` instead of `manage_Job_services.php`, which will 404 on case-sensitive filesystems.
5. **File Upload Validation & Repository Cleanup:** Restricting uploaded file MIME types/extensions, renaming uploads safely, adding a `.sql` seed file, and removing unused template/prototype directories (`henil/`, `login_page/`, `login_page1/`, `Education - Doc/`) would harden and streamline the codebase.
