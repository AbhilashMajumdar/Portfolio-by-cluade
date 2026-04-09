# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start local dev server (Vite, hot reload)
npm run build     # Production build to dist/
npm run preview   # Preview the production build locally
```

No test runner or linter is configured.

## Architecture

This is a single-page portfolio site for Abhilash Majumdar (Full Stack Developer at Cognizant). It is a pure React + Vite app with no routing — the entire page is one scrollable document.

**Styling system:** All styles live in two layers:
1. `src/index.css` — global CSS custom properties (design tokens) and reusable utility classes (`container`, `card`, `btn`, `btn-primary`, `btn-outline`, `section-title`, `section-label`, `divider`, `badge`). All colors, gradients, and shadows are defined here as CSS variables (e.g. `--accent`, `--bg-card`, `--gradient-text`).
2. Per-component CSS Modules (`.module.css` co-located with each `.jsx`) — used for layout and component-specific styles. Components mix `styles.foo` (from their module) with global utility class names (e.g. `className="container"` or `className="btn btn-primary"`).

**Navigation:** The Navbar and scroll-to-section CTAs use `document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })` directly — there is no React Router or state-based navigation.

**Fonts:** Inter (body) and Fira Code (monospace/badge elements) loaded from Google Fonts in `index.html`.

**Section order** (defined in `App.jsx`): Navbar → Hero → About → Skills → Experience → Projects → Achievements → Education → Footer.
