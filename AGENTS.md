# Repository Guidelines

## Project Structure & Module Organization
- `src/`: Core game logic (board state, moves, merge rules).
- `public/`: Static assets and entry HTML (`index.html`, CSS, icons).
- `tests/`: Unit and UI tests; mirrors `src/` tree (e.g., `src/board.ts` → `tests/board.test.ts`).
- `scripts/`: One-off utilities (data generation, migration).
- `docs/`: Design notes, screenshots, and architecture sketches.

## Build, Test, and Development Commands
- `npm install`: Install JS dependencies (if Node toolchain is used).
- `npm run dev`: Run a local dev server with hot reload (e.g., Vite).
- `npm run build`: Produce a production build into `dist/`.
- `npm test`: Run the test suite once in CI mode.
- Quick static preview (no toolchain): `python3 -m http.server 5173` from repo root, then open `http://localhost:5173/public/`.

## Coding Style & Naming Conventions
- Indentation: 2 spaces; UTF-8; LF newlines.
- JavaScript/TypeScript: camelCase for variables/functions, PascalCase for classes, UPPER_SNAKE_CASE for constants.
- Filenames: kebab-case for assets (`tile-2.png`), match module name for code (`board.ts`).
- Lint/format: ESLint + Prettier. Run `npm run lint` and `npm run format` before PRs.

## Testing Guidelines
- Framework: Jest or Vitest (preferred). Place tests under `tests/` and co-locate fixtures.
- Naming: `*.test.ts` or `*.test.js`; mirror source paths.
- Coverage: Aim ≥ 90% statements/branches for core logic in `src/`.
- Commands: `npm test` (CI), `npm run test:watch` (local TDD).

## Commit & Pull Request Guidelines
- Commits: Follow Conventional Commits (e.g., `feat(board): add merge logic`).
- PRs: Clear description, linked issue (`Fixes #123`), before/after screenshots for UI, and notes on perf/UX tradeoffs.
- Checks: PR must pass tests, lint, and build; include small, focused changes with rationale.

## Security & Configuration Tips
- Do not commit secrets. Use `.env.example` for required vars and document each key.
- Only import vetted dependencies; prefer standard APIs for randomness/DOM.
- Browser support: target modern evergreen browsers; gate features with capability checks.

## Architecture Overview
- Core loop: immutable board representation, pure move/merge functions, UI renders from state.
- Keep game logic framework-agnostic in `src/`; adapters handle DOM or canvas in `public/`.
