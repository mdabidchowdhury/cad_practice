# CAD 21-Day Sprint — Offline-First PWA

A fast, lightweight, **100% Offline-First Progressive Web App (PWA)** for mastering parametric 3D CAD in 21 days, mapped directly to Sandeep Dogra's *Autodesk Fusion 360: A Power Guide for Beginners and Intermediate Users (6th Edition)* with live tool switching across **Fusion 360**, **Onshape**, and **FreeCAD 1.0+**.

## Key Features
- **Duolingo-Style Daily Loop:** Opens directly to **Today's Build Mission (Day X)** with 3 focused daily blocks (Textbook Mechanics Drill, Scratch-Build Challenge, Constraint/Mass/Export Audit) and a **Day Complete!** banner + **Preview Tomorrow** toggle.
- **Triple-CAD Platform Switcher (`Fusion 360` | `Onshape` | `FreeCAD 1.0+`):** Dynamically swaps workspace names, feature terminology, parameter syntax (`fx` / `#var` / `VarSet`), and 0-DOF indicators across every card without resetting progress.
- **Spaced Repetition Review Tray:** Flag any drill or part with **+1d (24h)** or **+7d (7-Day)** to surface it automatically on future days.
- **21-Day Streak Calendar:** 4 color-coded phases with 3 mini-dots per day and automatic calendar date mapping from your Start Date.
- **CAD Mistake & Geometry Trap Log:** Capture errors directly from task cards, filter by category/platform/status, and reference the built-in **CAD Hygiene Rules** cheat card.
- **Speed & Skill Benchmark Tracker:** Auto-calculates **Build Speed Index** and **Clean Rebuild Rate**, paired with an SVG Target vs. Actual duration chart.
- **Offline-First & Portable:** Auto-saves to `localStorage` (`cad_sprint_v1`), supports full JSON Export/Import backups (with >7-day backup nudge), and precaches all assets via `vite-plugin-pwa`.

---

## Local Development

```bash
npm install
npm run dev
```

To build and preview the production PWA locally:

```bash
npm run build
npm run preview
```

---

## Installing as a Standalone Desktop / Mobile App
1. Run `npm run preview` (or open your deployed GitHub Pages URL) in Chrome, Edge, or Brave.
2. Click the **Install** icon in the browser address bar (`Install CAD 21-Day Sprint`).
3. The app launches in a standalone window and works 100% offline.

---

## Deploying to GitHub Pages

This repository includes `base: './'` in `vite.config.ts` and a ready-to-use GitHub Actions workflow at `.github/workflows/deploy.yml`.

1. Push this repository to GitHub with `main` as your default branch.
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Every push to `main` (or manual workflow dispatch) will build and deploy `dist/` automatically to `https://<your-username>.github.io/<repo-name>/`.
