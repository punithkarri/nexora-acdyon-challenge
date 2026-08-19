# Design Decisions

## 1. Why this approach over the obvious alternative?

**React + Vite + TypeScript + Tailwind CSS** was chosen as the stack for several deliberate reasons:

- **Vite over Create React App**: CRA is deprecated and slow. Vite provides near-instant HMR, faster builds, and a modern ESM-first architecture. It's the current industry standard for React projects.
- **Tailwind CSS v4 over vanilla CSS or CSS Modules**: Tailwind provides rapid, consistent styling with built-in responsive utilities and a design-token approach that enforces visual consistency across components. V4 offers CSS-native configuration without a separate config file.
- **TypeScript over JavaScript**: Type safety catches errors at build time, improves IDE support, and makes components self-documenting through interfaces — critical for a project meant to demonstrate engineering quality.
- **Framer Motion over CSS animations**: Framer Motion provides declarative, interruptible animations with scroll-triggered reveals and spring physics. This keeps animation logic readable and maintainable compared to raw CSS keyframes or GSAP.
- **Lucide React over FontAwesome or Heroicons**: Lucide is lightweight (~4KB per icon, tree-shakeable), visually consistent, and designed for modern interfaces. It avoids the bundle bloat of larger icon libraries.
- **No backend/routing library**: This is a single-page landing experience. Adding React Router or a backend would be unnecessary complexity for a static marketing page that deploys anywhere.

## 2. One trade-off made under the time limit

I prioritized the **product visualization and responsive landing experience** over implementing backend authentication, real data integrations, or multi-page routing. The product dashboard was built as real interactive React components with SVG-based charts rather than using a charting library (like Recharts or Chart.js) — this keeps the bundle small but limits chart interactivity (no tooltips, no zoom, no real-time updates).

**With a real week**, I would add:
- A functional data connection layer with sample API endpoints
- Authentication flow with sign-in/sign-up screens
- Richer dashboard interactions (chart tooltips, time-range filtering, drill-down)
- Persistent user preferences (theme, layout)
- Page transitions and routing for the Pricing, Documentation, and About pages
- Comprehensive unit and integration tests
- Performance profiling and Lighthouse optimization

## 3. Where AI tools were used

AI tools were used for:
- Initial component scaffolding and boilerplate generation
- Copy exploration and refinement for section headings and descriptions
- Debugging TypeScript and Tailwind CSS edge cases
- Reviewing responsive layout approaches for the dashboard at mobile breakpoints

The implementation was then **reviewed manually**, with layout behavior, animation timing, color consistency, responsive breakpoints, accessibility attributes, and production build behavior verified and adjusted. Component architecture, data separation, and the overall design system were designed intentionally rather than generated wholesale.
