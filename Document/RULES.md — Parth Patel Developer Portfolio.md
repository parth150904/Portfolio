# RULES.md — Portfolio Development Rules

These rules apply to all development work on the Parth Patel portfolio.

## 1. Core Development Rules

1. Follow `PRD.md` for product requirements.
2. Follow `DESIGN.md` for the approved visual direction.
3. Follow `ARCHITECTURE.md` for project structure and technical decisions.
4. Follow `PHASE.md` for implementation order.
5. Update `MEMORY.md` when project progress or decisions change.
6. Do not skip phases without a clear reason.
7. Do not modify unrelated functionality during a task.

## 2. Technology Rules

### Allowed primary stack
- React.
- JavaScript.
- HTML5.
- CSS3.

### CSS rules
- Use plain CSS.
- Do not use Tailwind CSS.
- Use CSS variables for shared design tokens.
- Keep styles organized.
- Avoid unnecessary global styles.

### Dependencies
- Keep dependencies minimal.
- Do not install a package just for a small visual effect.
- Explain why a new dependency is required.
- Do not replace the existing stack without approval.

## 3. 3D Design Rules

### Approved design balance

- Target approximately 45% 3D and 55% 2D.
- The uploaded reference image is the visual direction.
- Keep the interface premium, dark, and readable.

### 3D placement
- Main 3D laptop scene in the hero.
- Floating glass-style panels and geometric objects around the laptop.
- Subtle 3D depth on selected project cards.
- Small depth effects on icons and interface elements.
- Remaining sections should remain primarily 2D.

### 3D implementation
- Prefer lightweight CSS 3D when sufficient.
- Use WebGL only where it provides meaningful visual value.
- Keep the main 3D scene isolated from the rest of the page.
- Do not make the entire page depend on WebGL.
- Use optimized assets.
- Provide a fallback visual.
- Avoid excessive particles, reflections, and real-time shadows.

### Motion rules
- Smooth and subtle animations are the default.
- No aggressive camera movement.
- No flashing effects.
- No excessive scroll-triggered animations.
- No unnecessary movement that distracts from content.
- Respect `prefers-reduced-motion`.

## 4. UI and UX Rules

- Follow the approved colors and typography.
- Maintain consistent spacing.
- Keep headings clear.
- Keep buttons visually consistent.
- Ensure navigation works on mobile.
- Make interactive elements accessible.
- Maintain sufficient text contrast.
- Do not use decorative elements to hide missing content.
- Do not sacrifice usability for visual effects.

## 5. Content Honesty Rules

- Do not invent work experience.
- Do not invent client names or testimonials.
- Do not claim a concept is a completed product.
- Clearly identify projects that are in development.
- Only show live demo links that work.
- Only show repository links that exist.
- Only list skills that can be reasonably explained or demonstrated.
- Do not invent project metrics or business results.

## 6. Code Quality Rules

- Use reusable components.
- Keep components focused.
- Keep project data separate from UI.
- Use meaningful names.
- Avoid unnecessary code duplication.
- Remove unused code and dependencies.
- Handle loading and error states where applicable.
- Avoid hardcoded placeholder links in production.
- Keep the implementation understandable and maintainable.

## 7. Responsive Rules

Test:
- Desktop.
- Tablet.
- Mobile.

Check:
- No horizontal overflow.
- No overlapping text.
- Buttons remain usable.
- Project cards fit the screen.
- Hero scene scales correctly.
- Mobile performance remains acceptable.
- Static fallback works.

## 8. Accessibility Rules

- Use semantic HTML.
- Support keyboard navigation.
- Provide accessible names for controls.
- Add alternative text for meaningful images.
- Respect reduced-motion settings.
- Do not communicate important information only through color or animation.

## 9. Performance Rules

- Optimize images and 3D assets.
- Lazy-load non-critical visuals.
- Avoid unnecessary WebGL rendering.
- Avoid excessive blur and filter effects.
- Avoid layout shifts.
- Keep initial page loading lightweight.
- Test the site on a lower-powered device.
- Check performance after introducing new dependencies.

## 10. AI Coding Rules

AI-generated code must be reviewed and tested.

For each development task:
1. Understand the requirement.
2. Identify the files that need changes.
3. Make the smallest reasonable implementation.
4. Run the application.
5. Test the affected functionality.
6. Check responsive behavior.
7. Check browser console errors.
8. Update documentation if architecture or decisions change.

Do not assume that code works simply because it was generated.

## 11. Completion Rules

A task is complete only when:
- Implementation is present.
- The application runs.
- The affected feature has been tested.
- No relevant errors remain.
- Responsive behavior has been checked where relevant.
- Documentation and progress are updated when necessary.

## 12. Final Principle

Build a professional portfolio that is visually impressive, fast, accessible, honest, and easy to maintain.

The 3D design must support the portfolio, not control it.