# DESIGN.md — Parth Patel Developer Portfolio

## 1\. Design Direction

**Approved design:** Futuristic 3D + Premium Minimal 2D Hybrid.

The uploaded portfolio reference image is the primary visual reference for this project.

The portfolio must look modern, premium, futuristic, and professional. It should communicate that Parth builds useful digital products using full-stack development and AI.

### Design balance

* 45% 3D visual experience.
* 55% clean 2D interface and content.
* 3D should improve the visual experience, not make the website difficult to use.
* Content readability and performance are more important than decorative effects.

## 2\. Visual Identity

### Color palette

|Purpose|Color|
|-|-|
|Main background|`#090A0D`|
|Secondary background|`#101217`|
|Card background|`#14151D`|
|Main text|`#F2F3F5`|
|Muted text|`#9297A1`|
|Border|`#252831`|
|Primary accent — Lime|`#B8FF4D`|
|Secondary accent — Purple|`#9D7CFF`|
|Blue accent|`#72B8FF`|
|Success|`#8FF58B`|

Use lime for primary actions and important highlights. Use purple and blue for 3D lighting, depth, and secondary accents. Avoid using every accent color everywhere.

### Typography

* Primary font: Manrope.
* Technical labels: DM Mono.
* Headings: bold, clear, and modern.
* Body text: comfortable size and line height.
* Avoid excessively small text.

## 3\. Overall Layout

### Header

* Minimal dark header.
* PP logo/brand mark and Parth Patel.
* Navigation: About, Work, Stack, Process, Contact.
* Highlight the active section.
* Rounded outline "Get in Touch" action.
* Sticky or fixed navigation only if it does not obstruct content.
* Mobile navigation must be simple and accessible.

### Hero section

The hero is the main visual focus.

**Left side:**

* Small role badge: Full-Stack Developer.
* Main headline: "I build useful digital products."
* Highlight selected words using lime.
* Supporting text: Computer Engineering developer focused on full-stack web apps, API integration, and practical AI-powered applications.
* Primary button: View Projects.
* Secondary button: About & Bio.
* Small technology icons below the buttons.

**Right side:**

* Premium 3D laptop as the main object.
* Code symbol or coding screen on the laptop.
* Floating glass panels with short messages such as Build, Innovate, Scale.
* Small floating geometric objects.
* Subtle lime and purple light trails.
* A few floating technology or analytics elements.

The laptop and floating elements should feel like one coordinated composition, not unrelated decorations.

### Featured projects

Heading: "Things I've Built"

Supporting text: "A selection of real projects that solve real problems."

* Use a sticky vertical card stack (`.projects-stack`) with scroll-driven scale-back depth (native CSS `view()` timelines with `IntersectionObserver` fallback and `position: static` fallback under `prefers-reduced-motion: reduce)` or short viewports), displaying horizontal 2-column project cards on desktop and stacked single-column cards on mobile.
* Each card should have a project preview image.
* Show project name, short description, and relevant technology tags.
* Add a clear arrow or project details action.
* Use subtle borders, depth, and hover movement.
* Keep card content readable.
* Do not use excessive 3D tilt or motion.

Initial project content:

1. QR Restaurant Ordering System (WhatTheMenu).
2. CarShare — AI-Powered Ride-Sharing Platform.
3. Smart City Web Portal (Academic Project).
4. Smart Auction India.

Do not represent concepts or unfinished projects as completed products.

### Technology stack

* Display a pause-on-hover horizontal tech marquee strip above the grouped Technology Stack cards (wrapping into a static row under `prefers-reduced-motion: reduce`).
* Display technologies using clean icons and labels, with subtle scroll-driven card reveals and glow/hover effects.
* Avoid large floating 3D objects for every technology.
* Group technologies by purpose when useful.

### How I Build

Explain the development process in simple steps:

1. Understand the problem.
2. Plan the features and architecture.
3. Choose suitable technologies.
4. Build and test the application.
5. Improve and optimize.

Present this section primarily in 2D.

### About & Interviewer Snapshot (Elevated below Hero)

* Short, genuine Computer Engineering introduction (Silver Oak University, Ahmedabad · Fresher).
* Focus on practical development, problem-solving, core strengths, and verified links (Email, GitHub, LinkedIn, Resume download).
* Do not invent professional experience, client history, or qualifications.

### Contact

* Clear invitation for hiring managers and engineering teams (`Get in Touch`).
* Verified Email (with one-click Copy Email), GitHub, LinkedIn, and Resume download links.
* Quick Inquiry Note helper (`Copy Message` or `Open Mail App`) without fake backend claims.

## 4\. 3D Design System

### 3D intensity

Target visual balance: approximately 45% 3D and 55% 2D.

The percentage is a visual design target, not a measurable code or screen-area requirement.

### 3D placement

|Area|3D intensity|
|-|-|
|Hero laptop scene|High|
|Hero floating objects|Medium|
|Background lighting|Low|
|Project cards|Low to medium|
|Technology icons|Low|
|About section|Minimal|
|How I Build section|Minimal|
|Contact section|Minimal|

### 3D style

* Premium product-render appearance.
* Floating laptop with realistic perspective.
* Glass-style panels with subtle transparency.
* Soft purple and lime lighting.
* Controlled reflections and shadows.
* Rounded geometric objects.
* Consistent perspective and lighting.

### Motion

Default animation style: smooth and subtle.

Allowed:

* Gentle floating movement.
* Slow rotation of selected objects.
* Subtle parallax.
* Soft hover elevation.
* Smooth section transitions.
* Small button hover effects.

Avoid:

* Constant fast movement.
* Aggressive camera movement.
* Flashing effects.
* Excessive particles.
* Unnecessary scroll hijacking.
* Animations that delay reading or interaction.

## 5\. Background and Effects

* Use a dark background with subtle gradients.
* Add soft purple and green ambient lighting.
* Use grid or glow effects only where they support the composition.
* Keep backgrounds lightweight.
* Do not allow decorative effects to reduce text contrast.

## 6\. Responsive Design

### Desktop

* Two-column hero layout.
* Large 3D laptop composition.
* Four-column project grid when space allows.

### Tablet

* Reduce 3D scene size.
* Adjust hero spacing and project grid.
* Keep text and buttons comfortable to use.

### Mobile

* Stack hero content vertically.
* Place the 3D visual below or around the hero text without obstructing it.
* Use a lighter 3D scene or static fallback.
* Reduce decorative movement.
* Use one or two project cards per row depending on screen width.
* Ensure navigation, buttons, and text remain usable.

## 7\. Accessibility

* Maintain readable color contrast.
* Use semantic HTML.
* Provide accessible names for interactive controls.
* Provide alternative text for meaningful images.
* Support keyboard navigation.
* Respect `prefers-reduced-motion`.
* Do not make important information available only through animation.

## 8\. Design Quality Checklist

* \[ ] Matches the approved visual reference.
* \[ ] Approximately 45% 3D and 55% 2D visual balance.
* \[ ] Hero laptop scene is visually polished.
* \[ ] Lime and purple accents are consistent.
* \[ ] Project cards are readable and attractive.
* \[ ] Typography is consistent.
* \[ ] Mobile layout is clean.
* \[ ] Animations are smooth and subtle.
* \[ ] Reduced-motion behavior works.
* \[ ] No unnecessary visual clutter.
* \[ ] All project descriptions are honest.
* \[ ] Performance remains acceptable.

## 9\. Final Design Principle

The portfolio should feel like a premium digital product, not a 3D experiment.

The 3D experience attracts attention. The content, projects, and clear navigation build trust.

