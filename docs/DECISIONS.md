# BOUHDIDA — Decision Log

> Lightweight ADRs. Append new entries; never rewrite history. To change a decision, add a new entry that supersedes the old one.
> Statuses: **Accepted** (approved by Omar), **Proposed** (needs approval), **Superseded**.

---

## D-001 — Static SPA, no backend

**Status:** Accepted
**Decision:** Vite-built static single-page app. No server, database, or serverless functions in v1.
**Why:** Free hosting, minimal attack surface, simple operations.
**Consequence:** No contact form, no server-side analytics. Revisit only through a new decision.

## D-002 — Four-layer architecture with downward-only dependencies

**Status:** Accepted
**Decision:** `apps → os → ui → content/lib/styles`, enforced by lint boundary rules.
**Why:** Keeps shell, design system, and apps independently testable and replaceable.

## D-003 — Plugin-style, lazy-loaded apps

**Status:** Accepted
**Decision:** Each app exports a manifest and is loaded with `React.lazy`. The registry is the only place that lists apps.
**Why:** Small initial bundle; adding an app touches one folder and one registry line.

## D-004 — Vercel free tier hosting

**Status:** Accepted
**Decision:** Deploy to Vercel (free tier) as a static site with security headers via `vercel.json`.
**Why:** Zero cost, preview deployments, no `base` path needed.
**Consequence:** Respect free-tier limits. Hash routing means no rewrite rules.

## D-005 — Hash routing with the window store as the single source of truth

**Status:** Accepted
**Decision:** The hash is a derived projection of `windowStore` (focused window → `#/<appId>[/<param>]`). URL → store happens at load and on `hashchange`. Store → URL uses `history.replaceState`. Sync compares derived routes, so it is idempotent and loop-free.
**Why:** Avoids duplicated state, works on any static host, needs no router library.
**Trade-off:** `replaceState` keeps history clean, but Back does not step through every focus change. Only the focused window is in the URL.
**Revisit when:** Users or Omar want Back to retrace app navigation. Switching specific transitions to `pushState` would be a localized change in `os/routing`.

## D-006 — Custom Pointer Events for drag and resize, pure geometry

**Status:** Accepted
**Decision:** Own `useDrag` hook (Pointer Events + capture). All rules in pure `lib/geometry.ts`. Transient values during drag, commit on pointer-up. No drag library.
**Why:** No dependency, full control, easy unit tests.

## D-007 — Zustand for state, small focused stores

**Status:** Accepted
**Decision:** `windowStore`, `desktopStore`, `settingsStore`. Selectors only. Serializable state only. Content never in stores.

## D-008 — Dedicated mobile presenter

**Status:** Accepted
**Decision:** Below 768 px, `MobileAppScreen` + `MobileNav` replace `WindowFrame` + `Taskbar`. Same store, same apps; window geometry preserved.
**Why:** Draggable windows are a poor touch experience; state must survive rotation and resizing.

## D-009 — Pure terminal engine with a fixed allowlist

**Status:** Accepted
**Decision:** `execute(input, session, ctx) → { lines, session, effects }`. No `eval`, no real shell, no network. Side effects are returned as typed `Effect`s and applied by the view. VFS is generated from `content/` and is read-only.
**Why:** Makes "no real command execution" structural and testable.

## D-010 — Contact via links only

**Status:** Accepted
**Decision:** `mailto:`, LinkedIn, GitHub, and CV links. No form and no backend in v1.
**Consequence:** Optional form can be added later behind an adapter via a new decision.

## D-011 — No 3D until the core is stable

**Status:** Accepted
**Decision:** No WebGL, Three.js, or 3D in v1. CRT effects are CSS only. Any 3D proposal needs a separate approval after Phase 8.

## D-012 — Visual identity and palette

**Status:** Accepted (direction) / **Proposed** (hex values)
**Decision:** Hybrid retro CRT + modern SOC workstation. Midnight navy, charcoal, electric cyan, phosphor green, restrained amber. Semantic CSS-variable tokens.
**Open:** Exact hex values (provisional set in DESIGN_SYSTEM, contrast computed) and the error color (no red in the palette; amber + icon + text proposed).

## D-013 — Content in typed data modules; no invented facts

**Status:** Accepted
**Decision:** All personal content lives in `src/content/` as plain typed data supplied or approved by Omar. Empty data produces empty states. No placeholder prose.

## D-014 — Accessibility target

**Status:** Accepted
**Decision:** WCAG 2.2 AA, full keyboard operation, reduced-motion support, screen-reader-friendly controls, no color-only status.
**Note:** The brief said WCAG AA. Targeting 2.2 is the current AA revision and adds target-size and focus-appearance expectations. Say so if you want 2.1 instead.

## D-015 — Tailwind CSS v4 (CSS-first config)

**Status:** Accepted (assumed in approval, no objection to the compatibility note)
**Decision:** Use `tailwindcss` v4 with `@tailwindcss/vite` and an `@theme` block. No `tailwind.config.js`.
**Consequence:** Docs and snippets must follow v4 syntax.

## D-016 — Minimal dependency set; no extra libraries by default

**Status:** Accepted
**Decision:** No router library, no drag library, no component library, no form library, no state-persistence library, no schema library. `clsx` is the only small utility included for class composition. Anything added later needs an entry here.

## D-017 — TypeScript pinned to 6.0.x, ESLint pinned to 9.x

**Status:** Proposed
**Context (verified against the npm registry on 2026-11-30):**

- `typescript@latest` is 7.0.x, but `typescript-eslint@8.74.0` declares peer support `typescript >=4.8.4 <6.1.0`.
- `eslint-plugin-jsx-a11y@6.10.2` declares peer support up to `eslint ^9`. `eslint@latest` is 10.x.
  **Decision:** Pin `typescript@6.0.3` and `eslint@9.39.5` (with matching `@eslint/js`) until the lint ecosystem declares support for TS 7 and ESLint 10. Avoids forced `--legacy-peer-deps` or unsupported combinations.
  **Revisit when:** `typescript-eslint` and `eslint-plugin-jsx-a11y` publish peer ranges that include TS 7 / ESLint 10.

## D-018 — Exact-pinned versions with a committed lockfile

**Status:** Proposed
**Decision:** Install with `--save-exact`; commit `package-lock.json`; CI uses `npm ci`. Upgrades are deliberate, one group at a time, recorded in PROGRESS.md.
**Why:** Reproducible builds and reduced supply-chain surprise.

## D-019 — Axe-based component tests deferred

**Status:** Proposed
**Decision:** `vitest-axe` is not in the initial dependencies. Its last publish is January 2025. Accessibility is covered by `eslint-plugin-jsx-a11y`, Testing Library role/name queries, and keyboard tests. Reconsider `axe-core` directly (or a maintained wrapper) in Phase 8.

## D-020 — Dev-time version checks: `motion` and `lucide-react`

**Status:** Proposed
**Context:** The registry lists `motion@14.14.0` and `lucide-react@1.84.0`. Both are newer majors than I can confirm from prior knowledge.
**Decision:** In task 0.1, verify before relying on them: that `import { motion } from 'motion/react'` resolves, and that every Lucide icon planned for the 7 apps exists under its expected name. If either fails, record the actual API here and adjust, or pin the previous major.

## D-021 — Node 22 LTS

**Status:** Proposed
**Decision:** Pin Node 22 via `.nvmrc` and `package.json#engines`. Set the same version in Vercel project settings.
**Why:** Vite 8 and Vitest 5 require a modern Node; a pinned version keeps local, CI, and Vercel builds aligned.

## D-022 — Portfolio-only `neofetch` command

**Status:** Accepted (requested for the terminal UX milestone)
**Decision:** Add `neofetch` to the terminal's fixed command allowlist. It displays a static OMAR.OS ASCII mark, identity data from `src/content/identity.ts`, and verified application facts only.
**Why:** Provides a recognizable terminal profile without implying real SSH access or exposing host details.
**Consequence:** The command performs no operating-system inspection, shell execution, or network access.

## D-023 — BOUHDIDA public brand and digital-rain canvas

**Status:** Accepted (requested for the workstation redesign)
**Decision:** Use BOUHDIDA as the public-facing product brand. Permit one standalone Canvas effect, `src/os/effects/DigitalRain.tsx`, behind the existing interface; all other CRT overlays remain CSS-only.
**Why:** The animated data-rain backdrop is a requested signature visual for the cybersecurity workstation.
**Consequence:** The effect is decorative only, captures no pointer input, pauses for reduced motion and hidden documents, and performs no system or network access.

## D-024 — Cybersecurity-focused public portfolio scope

**Status:** Accepted (requested for the current portfolio content update)
**Decision:** The public registry contains Identity, Education, Experience, Projects, Skills, Career, Terminal and Contact. Certifications, languages, student activities and Labs are excluded from the public interface until separately approved.
**Why:** Keeps the published portfolio focused on cybersecurity, cloud computing, DevSecOps and infrastructure automation, and avoids surfacing information outside the current verified content scope.
**Consequence:** Additions or scope changes must be reflected in the registry and centralized content modules; proposed work must remain clearly distinguished from implemented work.

## D-025 — GitHub Pages deployment with a custom domain

**Status:** Accepted (requested for the production deployment)
**Decision:** Deploy the static Vite build to GitHub Pages through the official GitHub Actions Pages actions. Use `master` as the push trigger, Node.js 22, least-privilege job permissions, and `public/CNAME` for `bouhdida.me`.
**Why:** Uses the requested hosting and automation without introducing a backend or third-party deployment service.
**Consequence:** This supersedes D-004's Vercel hosting decision. The repository Pages source and domain DNS/HTTPS configuration must be verified separately; no deployment is considered live until Actions succeeds and HTTPS is valid.
