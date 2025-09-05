# 2048 Minimal — Color Vivo

[Lee esto en español](LEEME.md)

A minimal, fast, dependency‑free 2048 built with HTML/CSS/JS. It runs 100% locally (PWA with offline support), ships with multiple languages, and a custom blue → violet → red visual style with light/dark theme.

Live URL: https://2048.colorvivo.com
Source Code: https://github.com/dcarrero/2048

## Features
- 4×4 board with pure, immutable tile operations and smooth merges.
- Controls: Arrow keys/WASD and touch swipe on mobile.
- Local score and best (record) via `localStorage`.
- “Continue after 2048”, Undo (up to 50 moves), subtle animations.
- Light/Dark theme toggle; accessible, responsive UI.
- i18n: ES, EN, FR, IT, DE, PT, SV, NO, RU, RO, KO, JA, ZH.
- PWA: `manifest.json` + `service-worker.js` for offline play.
- Share score: Web Share / clipboard, plus buttons for X, Facebook, LinkedIn.

## Run Locally
- Option A: open `index.html` directly in your browser.
- Option B: serve statically:
  - `python3 -m http.server 5173` then open `http://localhost:5173/index.html`.

## Project Structure
- `index.html` — Layout: header, board, instructions, footer, share bar.
- `styles.css` — Minimal responsive styles, theme tokens, component styles.
- `script.js` — Game logic, rendering, input (keyboard/touch), i18n, sharing.
- `icons/` — PWA icons (`icon.svg`, `maskable.svg`, `icon-64.png`).

## Notes & Credits
- Inspired by the 2048 concept (Gabriele Cirulli, 2014); code and visual design are original.
- Privacy‑friendly: no tracking; all state stays in your browser.
- Branding/hosting: Color Vivo Internet. Cloud infrastructure: Stackscale.
- Authorship: An idea by David Carrero for Color Vivo Internet, assisted by GPT‑5 AI.
- GitHub: https://github.com/dcarrero/2048
