# Repository Guidelines

## Project Structure & Module Organization
- Next.js App Router with TypeScript; root layout lives in `src/app/layout.tsx`, main page in `src/app/page.tsx`, and global theme tokens/styles in `src/app/globals.css`.
- UI sections are client components with Framer Motion in `src/components/sections/*.tsx`, re-exported via `src/components/sections/index.ts` for clean imports.
- Shared helpers/constants sit in `src/lib` (e.g., `cn` class merger, design constants); static assets belong in `public`.

## Build, Test, and Development Commands
- Use `pnpm` (lockfile present). Common commands:
  - `pnpm dev` — start the dev server at `localhost:3000`.
  - `pnpm build` — production build to `.next`.
  - `pnpm start` — serve the built app.
  - `pnpm lint` — Next.js/TypeScript linting; run before every PR.
- For UI changes, spot-check in the browser after `pnpm dev` to catch animation/layout regressions.

## Coding Style & Naming Conventions
- TypeScript + React functional components; prefer Server Components unless hooks/animation require `"use client"` (as in section components).
- Component files use PascalCase and named exports; colocate section-specific assets next to the component.
- Tailwind CSS v4 utilities are primary; lean on theme tokens (e.g., `bg-primary`, `text-text-secondary`) instead of raw hex. Merge dynamic classes with `cn()` from `src/lib/utils.ts`.
- Follow existing 2-space indentation and double-quoted imports; keep imports grouped by std/lib/third-party/local.

## Testing Guidelines
- No automated test runner is configured yet. When adding logic-heavy helpers, include unit tests beside the module as `*.test.ts` once a runner is introduced; until then, document manual verification steps in PRs.
- For UI work, provide screenshots or short clips showing key interactions and responsive states.

## Commit & Pull Request Guidelines
- Commit messages are imperative and concise (e.g., `Add CTA scroll anchor`); keep commits focused.
- PRs should include: a short summary, screenshots/GIFs for UI updates, linked issue (if any), and commands executed (`pnpm lint`, `pnpm build` when relevant).
- Avoid bundling broad refactors with feature changes; favor small, reviewable PRs to keep feedback fast.
