# ARCHITECTURE.md — Parth Patel Developer Portfolio

## 1. Architecture Overview

The portfolio MVP will use a frontend-first architecture.

### Main stack

- React.
- JavaScript.
- HTML5.
- CSS3.
- Responsive CSS.
- Optional 3D technology only when justified by the design and performance requirements.

Tailwind CSS is not permitted. Use plain CSS or a suitable lightweight UI library only when necessary.

### MVP architecture

The MVP is a static frontend portfolio. It does not require a backend, database, authentication, or admin dashboard.

## 2. Application Structure

Suggested folder structure:

```text
portfolio/
├── public/
│   ├── images/
│   ├── models/
│   ├── icons/
│   └── favicon.svg
│
├── src/
│   ├── assets/
│   │   ├── images/
│   │   ├── models/
│   │   └── icons/
│   │
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── Button.jsx
│   │   ├── SectionHeading.jsx
│   │   ├── ProjectCard.jsx
│   │   └── TechIcon.jsx
│   │
│   ├── sections/
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Projects.jsx
│   │   ├── Stack.jsx
│   │   ├── HowIBuild.jsx
│   │   └── Contact.jsx
│   │
│   ├── scenes/
│   │   ├── HeroScene.jsx
│   │   └── SceneFallback.jsx
│   │
│   ├── data/
│   │   ├── navigation.js
│   │   ├── process.js
│   │   ├── profile.js
│   │   ├── projects.js
│   │   └── technologies.js
│   │
│   ├── hooks/
│   ├── styles/
│   │   ├── global.css
│   │   ├── variables.css
│   │   ├── animations.css
│   │   └── responsive.css
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── DESIGN.md
├── PRD.md
├── ARCHITECTURE.md
├── RULES.md
├── PHASE.md
└── MEMORY.md
```

This is a suggested structure. Keep the implementation simpler if a folder is not needed.

## 3. Component Responsibilities

### App.jsx
- Main application layout.
- Section ordering.
- Shared page-level structure.

### Header.jsx
- Brand.
- Navigation.
- Mobile navigation.
- Contact action.

### Hero.jsx
- Main heading and introduction.
- Calls to action.
- Technology icons.
- Hero scene integration.

### HeroScene.jsx
- 3D laptop visual.
- Floating panels and objects.
- Scene lighting and camera, if a WebGL solution is used.
- Responsive scene behavior.
- Reduced-motion and fallback support.

### SceneFallback.jsx
- Lightweight static alternative to the 3D scene.
- Used when WebGL is unsupported, disabled, or unsuitable.

### ProjectCard.jsx
- Project preview.
- Project name and description.
- Technology labels.
- Project links and status.

### Other sections
Each section should have one clear responsibility and remain independent where practical.

## 4. 3D Architecture

### Main principle

Do not build the entire portfolio as a 3D application.

The 3D experience should be focused mainly on the hero section. Other sections should use CSS-based depth and subtle interactions.

### Preferred implementation order

1. Create the hero layout using React and CSS.
2. Build the visual composition with optimized images or CSS 3D transforms where practical.
3. Evaluate whether an interactive WebGL scene is actually necessary.
4. If it materially improves the result, introduce a 3D library for the hero scene only.
5. Keep the rest of the site independent of the 3D rendering system.

Do not add Three.js, React Three Fiber, or other heavy dependencies automatically. First evaluate whether CSS transforms or a pre-rendered visual can achieve the desired result. If a 3D library is selected, document the reason and package requirements.

### 3D scene responsibilities

- Main laptop model or visual.
- Floating glass-style information panels.
- Geometric decorative objects.
- Controlled lighting.
- Subtle motion.
- Responsive scaling.

### 3D performance requirements

- Load the scene lazily when appropriate.
- Optimize model polygon counts and texture sizes.
- Compress large assets.
- Avoid unnecessary real-time shadows.
- Avoid excessive transparent objects.
- Limit animation loops and rendering work.
- Stop or reduce rendering when the scene is not visible, where practical.
- Provide a static fallback.
- Respect reduced-motion preferences.
- Do not make core information dependent on WebGL.

## 5. CSS Architecture

Use CSS variables for colors, spacing, borders, and typography.

Separate:
- Global styles.
- Design tokens.
- Component styles.
- Animations.
- Responsive rules.

Use CSS 3D transforms for lightweight effects such as:
- Card perspective.
- Small hover tilt.
- Floating UI panels.
- Layered shadows.

Avoid applying expensive filters and animations to large areas unnecessarily.

## 6. Data Architecture

Keep project and technology content separate from UI components.

Example project data:

```javascript
export const projects = [
  {
    id: "qr-ordering",
    title: "QR Restaurant Ordering System",
    description: "A QR-based food ordering system with restaurant management features.",
    technologies: ["React", "Node.js", "MongoDB"],
    status: "In development",
    liveUrl: "",
    sourceUrl: ""
  }
];
```

Update status and links to match the actual project state. Do not use placeholder URLs in production.

## 7. Navigation and User Flow

Main user journey:

1. Visitor opens the portfolio.
2. Visitor sees the hero introduction.
3. Visitor reads the About & Interviewer Snapshot (education, strengths, verified links).
4. Visitor explores featured projects.
5. Visitor checks technologies and development process (`How I Build`).
6. Visitor contacts Parth, downloads his resume, or opens a confirmed external profile.

Navigation should use section anchors where appropriate. Ensure smooth scrolling does not interfere with accessibility.

## 8. Responsive Architecture

### Desktop
- Two-column hero.
- Full hero visual.
- Larger project grid.
- Full visual effects.

### Tablet
- Adapt hero proportions.
- Reduce scene size and detail.
- Adjust project columns.

### Mobile
- Single-column layout.
- Simplified or static 3D scene.
- Touch-friendly navigation and buttons.
- No hover-only functionality.
- Avoid oversized assets.

## 9. Performance and Quality

- Optimize image formats and dimensions.
- Use lazy loading for non-critical images.
- Avoid unnecessary dependencies.
- Avoid duplicate rendering and event listeners.
- Test on lower-powered mobile devices.
- Test with WebGL disabled or unavailable.
- Test reduced-motion behavior.
- Check browser console and network requests.
- Ensure content remains usable when the 3D scene fails.

## 10. Future Architecture

A backend may be added later for:
- Contact form processing.
- Admin-managed projects.
- CMS.
- Analytics.
- AI portfolio assistant.

Possible future backend: Node.js and Express. A database such as MongoDB should only be introduced when dynamic data storage is actually needed.

Do not add backend infrastructure to the static MVP without a clear requirement.