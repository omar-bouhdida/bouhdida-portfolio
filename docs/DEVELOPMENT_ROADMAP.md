# BOUHDIDA — Development Roadmap

> Status: **Proposed, pending approval.**
> Quality over speed. No time estimates. Each phase ends in a working, tested, deployable state. Phases are approved individually before they start.

## Working agreement

For every task:

1. **Before:** inspect relevant files, propose the approach, list files to create/modify, flag compatibility issues.
2. **During:** implement only the requested task, preserve existing behavior.
3. **After:** list changed files, explain how it works, give test commands, list limitations. Record results in [PROGRESS.md](./PROGRESS.md). Tests are reported as passed only if actually run.

## Phase 0 — Tooling and foundation

Scope: no UI features.

| Task | Detail                                                                                                                                                                                                   |
| ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0.1  | Scaffold Vite + React + TypeScript (strict), exact-pinned dependencies, `.nvmrc`, `engines`.                                                                                                             |
| 0.2  | Tailwind v4 via `@tailwindcss/vite`, empty `tokens.css`, and `index.css` with `@theme` wiring.                                                                                                           |
| 0.3  | ESLint 9 flat config with type-aware rules, `react-hooks`, `jsx-a11y`, security bans (`no-eval`, `no-new-func`, `no-implied-eval`, `react/no-danger`), layer-boundary `no-restricted-imports`. Prettier. |
| 0.4  | Vitest + Testing Library + jsdom; one smoke test; coverage via v8.                                                                                                                                       |
| 0.5  | Path alias `@/` → `src/`, kept in sync across Vite, TS, and Vitest.                                                                                                                                      |
| 0.6  | GitHub Actions workflow for GitHub Pages: install, typecheck, lint, format check, test, build, and deploy the `dist/` artifact.                                                                          |
| 0.7  | Empty folder skeleton per ARCHITECTURE §3 with README stubs where useful. Docs committed.                                                                                                                |

Exit: `npm run typecheck`, `lint`, `format:check`, `test`, and `build` all pass; the GitHub Pages deployment workflow succeeds.

## Phase 1 — Design system

| Task | Detail                                                                                                                                                 |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1.1  | `tokens.css` from approved palette; Tailwind theme mapping; token contrast test.                                                                       |
| 1.2  | Self-hosted font, base typography, focus styles, reduced-motion base.                                                                                  |
| 1.3  | Primitives (`Button`, `IconButton`, `Panel`, `Badge`, `Tabs`, `ProgressBar`, `Kbd`, `Tooltip`, `Dialog`, `Link`, `EmptyState`, `Skeleton`) with tests. |
| 1.4  | `CrtOverlay` and `crt.css` with toggle and reduced-motion handling.                                                                                    |
| 1.5  | Dev-only preview page for the primitives (excluded from the production entry).                                                                         |

Exit: all primitives keyboard-operable and tested; contrast test green; overlay does not break text contrast.

## Phase 2 — Window manager core

| Task | Detail                                                                                                                     |
| ---- | -------------------------------------------------------------------------------------------------------------------------- |
| 2.1  | `lib/geometry.ts` pure functions and exhaustive unit tests (clamp, drag, resize per edge, minimum size, maximize/restore). |
| 2.2  | `windowStore` with all actions and tests (z-order, single instance, focus after close/minimize).                           |
| 2.3  | `useDrag` hook (Pointer Events + capture).                                                                                 |
| 2.4  | `WindowFrame`, `TitleBar`, resize handles, keyboard move/resize, focus management.                                         |
| 2.5  | App registry and types with one dummy app, used only for testing.                                                          |

Exit: a dummy window can be opened, moved, resized, minimized, maximized, closed via mouse, touch, and keyboard. Geometry and store tests green.

## Phase 3 — Shell and routing

| Task | Detail                                                                         |
| ---- | ------------------------------------------------------------------------------ |
| 3.1  | `Desktop`, `DesktopIcon`, `Wallpaper`, selection and keyboard grid navigation. |
| 3.2  | `Taskbar`, `StartMenu`, `Clock`, tray toggles, `settingsStore`.                |
| 3.3  | `lib/hashRoute.ts` (parse/format) with hostile-input tests.                    |
| 3.4  | `os/routing` store ↔ hash sync (ARCHITECTURE §7) with convergence tests.       |
| 3.5  | `BootScreen`, once-per-session flag, skip behavior, deep-link bypass.          |
| 3.6  | Error boundary per window, lazy `Suspense` fallbacks, `ContextMenu`.           |

Exit: deep links open the right window, URL and state converge in all tested scenarios, no feedback loops, shell works keyboard-only.

## Phase 4 — Mobile presenter

| Task | Detail                                                                             |
| ---- | ---------------------------------------------------------------------------------- |
| 4.1  | `useMediaQuery` and presenter switch at 768 px.                                    |
| 4.2  | `MobileAppScreen` and `MobileNav` (launcher grid, back/close).                     |
| 4.3  | State preservation across breakpoint changes. `100dvh` and safe-area handling.     |
| 4.4  | Responsive pass on shell components; verify on real iOS Safari and Android Chrome. |

Exit: every shell interaction reachable by touch; breakpoint crossing loses nothing; no horizontal scroll at 320 px.

## Phase 5 — Content-driven apps

**Blocked on Omar supplying content** (REQUIREMENTS OQ-2, OQ-3, OQ-4).

| Task | Detail                                                                                          |
| ---- | ----------------------------------------------------------------------------------------------- |
| 5.1  | Content types and Zod-free validation tests (unique IDs, valid URLs, no empty required fields). |
| 5.2  | Identity.exe                                                                                    |
| 5.3  | Education.exe                                                                                   |
| 5.4  | Skills.exe                                                                                      |
| 5.5  | Projects.exe (list/detail, `param` sub-route, hash sync)                                        |
| 5.6  | Contact.exe (mailto, LinkedIn, GitHub, CV, copy-email)                                          |

Exit: each app renders only supplied data, shows an empty state when data is missing, and passes keyboard and component tests. Omar reviews every content string for accuracy.

## Phase 6 — Terminal

| Task | Detail                                                                                |
| ---- | ------------------------------------------------------------------------------------- |
| 6.1  | Engine: tokenizer/parser, session model, result and effect types, with tests.         |
| 6.2  | VFS from `content/`, path resolution, traversal-rejection tests.                      |
| 6.3  | Commands from the allowlist, one file and one test file each.                         |
| 6.4  | Autocomplete and history logic (pure), with tests.                                    |
| 6.5  | `Terminal.tsx` view: input, output rendering, effect application, live-region output. |
| 6.6  | Mobile affordances: tappable suggestions, on-screen keyboard behavior.                |

Exit: allowlist guard test proves no unknown command executes; lint confirms no banned APIs in `engine/`; every command output traces to `content/` or the command itself.

## Phase 7 — Labs

Labs is not part of the current eight-application registry. Any future Labs or Arcade
module requires a separately approved scope and verified content; no games or laboratory
activities are represented as available.

| Task | Detail                                                                                  |
| ---- | --------------------------------------------------------------------------------------- |
| 7.1  | Define lab content and scope only after approved information is supplied.               |
| 7.2  | Implement selected modules with accessible keyboard and touch interactions.             |
| 7.3  | Load interactive modules on demand and respect reduced-motion and inactive-state rules. |

Exit: only implemented and verified modules are presented as available; no placeholder games or lab results are fabricated.

## Phase 8 — Hardening and launch

| Task | Detail                                                                                                                                                          |
| ---- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 8.1  | Accessibility audit: automated checks (add `axe-core`-based tests at this point if still maintained and justified) plus manual keyboard and screen-reader pass. |
| 8.2  | Performance: bundle analysis, Lighthouse, budget verification against NFR-PERF.                                                                                 |
| 8.3  | SEO, Open Graph/Twitter metadata, favicon, `noscript` fallback content.                                                                                         |
| 8.4  | Reduced-motion and CRT-off review.                                                                                                                              |
| 8.5  | Security review: CSP on production, headers, dependency audit.                                                                                                  |
| 8.6  | Cross-browser and device matrix pass (NFR-COMP-01).                                                                                                             |
| 8.7  | Production deploy and final docs update.                                                                                                                        |

Exit: all NFRs verified with recorded results in PROGRESS.md.

## Post-v1 backlog (not scheduled, not approved)

- Additional themes (amber phosphor etc.)
- Optional contact form behind an adapter (requires a new DECISIONS entry)
- Playwright smoke tests in CI
- 3D, only after the core is stable and with a separate approval (D-011)
- Sound effects with a global mute (off by default)
- EN/FR content (depends on OQ-4)
