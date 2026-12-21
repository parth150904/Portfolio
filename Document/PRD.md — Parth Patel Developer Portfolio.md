# PRD.md — Parth Patel Developer Portfolio

## 1. Product Overview

Build a premium, responsive personal developer portfolio for Parth Patel.

The portfolio will present development skills, real projects, AI application work, engineering process, and contact information to recruiters, hiring managers, technical interviewers, and developers.

The approved visual direction is a **Futuristic 3D + Premium Minimal 2D Hybrid** inspired by the uploaded reference image.

## 2. Product Goals

1. Create a professional online identity.
2. Present projects in a clear and attractive way.
3. Demonstrate full-stack and AI application development capabilities.
4. Help recruiters understand technical skills, education, and project experience.
5. Communicate Parth's engineering process clearly.
6. Make it easy to contact Parth or download his resume.
7. Deliver a fast and responsive experience across devices.

## 3. Target Users

- Recruiters.
- Hiring managers.
- Engineering interviewers.
- Developers and technical visitors.
- People interested in AI-powered applications.

## 4. Core Positioning

Primary positioning: Full-Stack Developer and AI Application Builder.

The portfolio should communicate practical application development, API integration, frontend-to-backend understanding, and the use of AI tools in development.

Do not claim years of professional experience, employment history, client results, or completed products without evidence.

## 5. Approved Visual Direction

### Design reference

The uploaded dark futuristic portfolio screenshot is the primary visual reference.

### Visual balance

- Approximately 45% 3D.
- Approximately 55% 2D.
- Dark premium background.
- Lime and purple accents.
- Large typography.
- Floating laptop hero scene.
- Subtle glass-style panels.
- Premium project preview cards.

3D is concentrated in the hero and selected visual details. The remaining content should prioritize clarity and readability.

### Animation

Smooth and subtle by default. Avoid excessive movement and performance-heavy effects.

## 6. MVP Features

### 6.1 Header and navigation

- Brand/logo.
- About.
- Work.
- Stack.
- Process.
- Contact.
- Get in Touch action.
- Responsive mobile navigation.

### 6.2 Hero

- Developer role badge.
- Main headline.
- Short introduction.
- View Projects button.
- About & Bio button.
- Technology icons.
- 3D laptop and floating visual composition.

### 6.3 Featured projects

Initially support 3–4 project cards.

Priority projects:
- QR Restaurant Ordering System.
- AI Sharing Platform.
- AI Voiceover Concept.
- Other portfolio project or concept only when its actual status is clearly represented.

Each project may contain:
- Name.
- Description.
- Preview image.
- Technology tags.
- Project status.
- Live demo link, if available.
- Source code link, if available.
- Case study/details link, if implemented.

### 6.4 Technology stack

Show relevant frontend, backend, database, and AI technologies using icons and labels.

Only display technologies that Parth can reasonably explain or demonstrate.

### 6.5 How I Build

Explain the development workflow:
- Understand the requirement.
- Plan the solution.
- Select technologies.
- Build the application.
- Test and improve.

### 6.6 About & Interviewer Snapshot

Include a concise Computer Engineering introduction (Silver Oak University, Ahmedabad), Fresher status, core strengths, and direct verified links (Email, GitHub, LinkedIn, Resume download) elevated right below the Hero for hiring managers.

### 6.7 Contact

Include confirmed contact channels and a clear contact action.

A contact form is optional for the MVP. If included, its actual submission and error behavior must be implemented and tested.

### 6.8 Footer

- Brand.
- Navigation links.
- Confirmed social links.
- Copyright year generated dynamically if practical.

## 7. Functional Requirements

- Navigation links must work.
- Project links must point to real destinations.
- Buttons must perform their stated actions.
- Responsive layout must work on desktop, tablet, and mobile.
- Animations must not block interaction.
- 3D content must have a fallback for unsupported or reduced-motion situations.
- No fake contact submission or fake project links.

## 8. Non-Functional Requirements

### Performance
- Optimize images and 3D assets.
- Lazy-load non-critical content.
- Avoid loading heavy 3D libraries on every page section.
- Avoid unnecessary dependencies.
- Prevent layout shifts where possible.

### Accessibility
- Semantic HTML.
- Keyboard accessibility.
- Readable contrast.
- Alternative text.
- Reduced-motion support.

### SEO
- Meaningful page title and description.
- Correct heading hierarchy.
- Social sharing metadata.
- Descriptive links and image alternatives.

### Security
- Do not expose API keys or secrets.
- Validate any contact form on the server if a backend is introduced.
- Do not collect unnecessary personal data.

## 9. MVP Exclusions

The initial version does not require:
- User authentication.
- Database.
- Admin dashboard.
- CMS.
- Backend API.
- AI chatbot.
- Analytics dashboard.
- Client portal.

These may be considered later if there is a genuine need.

## 10. Success Criteria

The MVP is successful when:
- The website is deployed and accessible.
- The approved design direction is implemented.
- All main sections are complete.
- Project information and links are accurate.
- The site works on common screen sizes.
- The 3D hero is optimized and has a fallback.
- Navigation and interactions work.
- No major console errors or broken links remain.
- The portfolio is easy to understand and contact through.

## 11. Future Enhancements

Potential future features:
- AI portfolio assistant.
- Dynamic project management.
- CMS or admin dashboard.
- Contact form backend.
- Analytics.
- Additional interactive 3D scenes.

Future features must not delay the completion of the MVP.