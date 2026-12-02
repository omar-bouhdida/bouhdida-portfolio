# BOUHDIDA — Architecture

> Status: **Proposed, pending approval of the documentation set.**
> Source of truth for structure and boundaries. Decisions and their rationale are recorded in [DECISIONS.md](./DECISIONS.md).

## 1. Overview

BOUHDIDA is a **static single-page application**. There is no backend, no server-side rendering, and no router library. It is built with Vite and deployed as static files to GitHub Pages through GitHub Actions.

| Concern   | Choice                                                             |
| --------- | ------------------------------------------------------------------ |
| UI        | React + TypeScript (strict)                                        |
| Build     | Vite                                                               |
| Styling   | Tailwind CSS v4 (CSS-first config) over CSS-variable design tokens |
| Animation | Motion (`motion/react`), open/close/minimize transitions only      |
| State     | Zustand (small, focused stores)                                    |
| Icons     | Lucide                                                             |
| Tests     | Vitest, Testing Library, jsdom                                     |
| Hosting   | GitHub Pages (static output, deployed by GitHub Actions)           |

## 2. Layering

Dependencies point **downward only**. A lower layer never imports from a higher one.

```
apps/      Identity, Education, Projects, Skills, Certifications, Experience, Terminal, Labs, Career, Contact
   ↓
os/        desktop shell, window manager, taskbar, app registry, boot, mobile presenter
   ↓
ui/        design-system primitives (Button, Panel, Tabs, Badge, ...)
   ↓
content/ + lib/ + styles/    typed data, pure utilities, design tokens
```

Enforced rules:

- `os/` never imports from `apps/*` internals. It only knows the registry (`os/registry`), which lazy-imports each app.
- `apps/*` never import from each other. Shared needs go to `ui/` or `lib/`.
- `ui/` has no knowledge of windows, apps, or stores.
- `lib/` is pure TypeScript with no React and no DOM access (except where a file is explicitly named as a browser adapter).
- `content/` is data and types only. No React, no logic beyond constants and simple lookups.

These are enforced with ESLint `no-restricted-imports` boundary rules (Phase 0) so violations fail CI instead of relying on review.

## 3. Folder structure

The following is the proposed target structure. The current compact implementation
renders the application previews through `os/desktop/PreviewContent.tsx`; it does not
yet have the full window manager or separate application component folders.

```
omar-os/
├─ public/                     favicon, og-image, CV file (supplied by Omar)
├─ src/
│  ├─ main.tsx
│  ├─ app/                     App.tsx, providers, ErrorBoundary, boot orchestration
│  ├─ os/
│  │  ├─ desktop/              Desktop, DesktopIcon, Wallpaper, ContextMenu
│  │  ├─ windows/              WindowLayer, WindowFrame, TitleBar, MobileAppScreen
│  │  ├─ taskbar/              Taskbar, StartMenu, Clock, TrayStatus, MobileNav
│  │  ├─ registry/             appRegistry.ts, types.ts
│  │  ├─ routing/              hash codec + store sync (see §6)
│  │  └─ effects/              CrtOverlay, BootScreen
│  ├─ apps/
│  │  ├─ identity/  education/  projects/  skills/
│  │  ├─ experience/  career/  contact/
│  │  └─ terminal/
│  │     ├─ Terminal.tsx       view only
│  │     └─ engine/            allowlisted commands (pure TS)
│  ├─ stores/                  windowStore, desktopStore, settingsStore
│  ├─ content/                 profile, education, experience, projects, skills, career, contact
│  ├─ ui/                      design-system primitives
│  ├─ hooks/                   useMediaQuery, useDrag, useReducedMotion
│  ├─ lib/                     geometry.ts, hashRoute.ts, cn.ts, a11y helpers
│  ├─ styles/                  tokens.css, crt.css, index.css
│  └─ test/                    setup.ts, factories
├─ docs/
├─ vercel.json                 security headers (see §10)
└─ vite.config.ts, tsconfig*.json, eslint.config.js, .prettierrc
```

## 4. Component hierarchy

```
<App>
 ├─ <ErrorBoundary>
 ├─ <BootScreen/>                  skippable, once per session
 └─ <OSShell>
     ├─ <Wallpaper/>
     ├─ <Desktop>                  icon grid, keyboard navigable
     ├─ <WindowLayer>
     │   ├─ desktop:  <WindowFrame app=…> → <Suspense><AppComponent/></Suspense>
     │   └─ mobile:   <MobileAppScreen app=…> → <Suspense><AppComponent/></Suspense>
     ├─ <Taskbar> (desktop) | <MobileNav> (mobile)
     └─ <CrtOverlay/>              pointer-events: none, toggleable
```

The same `AppComponent` renders in both presenters. Apps are presenter-agnostic: they receive `AppProps` and adapt to their container with CSS container queries, not viewport checks.

## 5. App plugin system

Each app exports a manifest. The registry is the only place that lists apps.

```ts
type AppId =
  | 'identity'
  | 'education'
  | 'projects'
  | 'skills'
  | 'experience'
  | 'terminal'
  | 'career'
  | 'contact'

interface AppManifest {
  id: AppId
  title: string // e.g. "Identity.exe"
  icon: LucideIcon
  component: LazyExoticComponent<ComponentType<AppProps>>
  defaultSize: { w: number; h: number }
  minSize: { w: number; h: number }
  singleInstance: true // all eight registered applications
}

interface AppProps {
  windowId: WindowId
  /** Optional sub-route, e.g. a project slug. Owned by windowStore (see §6). */
  param?: string
  setParam: (next: string | undefined) => void
}
```

Adding an app means one folder plus one registry entry. Each app is a separate Vite chunk via `React.lazy`.

## 6. Window and desktop management

### State shape

```ts
type WindowStatus = 'normal' | 'minimized' | 'maximized'

interface WindowState {
  appId: AppId
  rect: Rect // { x, y, w, h }, desktop coordinates
  restoreRect: Rect | null // set while maximized
  status: WindowStatus
  param?: string // app sub-route, mirrored to the hash
}

interface WindowStore {
  windows: Record<WindowId, WindowState>
  order: WindowId[] // back → front; array position IS the z-order
  // actions
  open(appId: AppId, param?: string): void // open or focus (single instance)
  close(id: WindowId): void
  focus(id: WindowId): void
  minimize(id: WindowId): void
  toggleMaximize(id: WindowId): void
  move(id: WindowId, rect: Rect): void
  resize(id: WindowId, rect: Rect): void
  setParam(id: WindowId, param?: string): void
}
```

There are no z-index counters. Rendering order follows `order`.

### Dragging and resizing

- Custom **Pointer Events** with `setPointerCapture`, implemented in `hooks/useDrag.ts` (target: roughly 100 lines). No drag library.
- The hook only converts pointer deltas into proposed rects. All rules (clamping to the desktop, minimum size, keeping the title bar reachable, snapping if added later) live in **pure functions in `lib/geometry.ts`**, e.g. `clampRect`, `applyDrag`, `applyResize(edge, delta, bounds, minSize)`.
- During a drag, the hook updates a transient local value (CSS transform) and commits to the store on pointer-up, avoiding store churn at 60 Hz. Commit happens through `move`/`resize`, which re-run `clampRect`.
- `touch-action: none` applies only on the title bar and resize handles.
- Motion animates open, close, and minimize. It never drives drag.

### Keyboard

- Title bar controls are real `<button>` elements with accessible names.
- Move: focus the window, then `Alt+Arrow`. Resize: `Alt+Shift+Arrow`. Step size and clamping reuse `lib/geometry.ts`.
- `Esc` closes the focused window. Focus returns to the element that opened it (desktop icon, start menu item, or terminal).
- `Tab` order: taskbar → focused window → desktop icons. Minimized windows are `inert`.

### Mobile presenter

- Below the `md` breakpoint (768 px) the shell renders `MobileAppScreen` instead of `WindowFrame`. Same store, same apps, different presenter.
- Exactly one app is visible full-screen: the top non-minimized window. Position and size are ignored on mobile but preserved in the store, so crossing the breakpoint (rotation, resize) never loses state.
- Navigation: a bottom bar with a launcher grid and a back/close control, replacing the desktop taskbar. Windows are not draggable on mobile.
- Layout uses `100dvh` and safe-area insets.

## 7. Routing and URL state (single source of truth)

**The window store is the only source of truth. The URL hash is a derived projection of it, plus a one-way input at load time and on `hashchange`.** There is no second state container.

### Hash grammar

```
#/                      desktop (no focused app)
#/<appId>               that app is the focused window
#/<appId>/<param>       app with a sub-route, e.g. #/projects/<slug>
```

- `appId` must be in the registry. `param` must match `^[a-z0-9-]{1,64}$`.
- Anything else is treated as `#/` and normalised.
- Only the **focused** window is encoded. Other open windows are session state and are not encoded in the URL.

### Sync rules

1. `lib/hashRoute.ts` holds pure `parseHash(hash) → Route` and `formatHash(route) → string`.
2. `deriveRoute(windowState)` returns the route for the top non-minimized window, or the desktop route if none.
3. **Store → URL:** a single subscriber in `os/routing` computes `formatHash(deriveRoute(state))` and, if it differs from `location.hash`, writes it with `history.replaceState`. `replaceState` does not fire `hashchange`, so there is no feedback loop.
4. **URL → store:** on initial load and on every `hashchange` (manual edit, pasted link, Back/Forward), parse the hash. If the parsed route differs from `deriveRoute(currentState)`, dispatch `open(appId, param)` or focus the desktop. Comparing derived values (not setting a flag) makes the sync idempotent.
5. **Initial load:** the boot screen is skipped when the URL targets an app. The target app opens once boot completes.
6. Apps never read or write `location.hash`. They call `setParam`, which updates the store, which updates the URL.

`replaceState` is chosen over `pushState` to avoid polluting history with every focus change. Back/Forward still works for manually navigated hashes. See DECISIONS D-005 for the trade-off and revisit trigger.

### Required tests

- `parseHash` / `formatHash` round-trip, malformed and hostile inputs (`#/projects/<script>`, very long params, unknown `appId`).
- Store → URL and URL → store convergence, including: opening two apps then editing the hash; closing the focused window; minimizing the last window.
- No `hashchange` feedback loop (spy on dispatch count).

## 8. State management

| Concern                                           | Where                  | Persisted                                    |
| ------------------------------------------------- | ---------------------- | -------------------------------------------- |
| Windows, focus, z-order, param                    | `windowStore`          | No                                           |
| Boot state, selected icon, start menu             | `desktopStore`         | Boot-seen flag (`sessionStorage`)            |
| CRT toggle, sound, motion override, theme variant | `settingsStore`        | `localStorage`, versioned, validated on read |
| Terminal history, cwd                             | Terminal-local reducer | No                                           |
| Game state                                        | Local to each game     | High scores only (optional, `localStorage`)  |

Rules:

- Static content never enters a store.
- Components use selectors, never the whole store.
- Stores hold plain, serializable data only (no functions, no DOM nodes, no components).
- Persisted data is parsed defensively. Corrupt or outdated values fall back to defaults and never throw.

## 9. Terminal engine

A pure interpreter in `apps/terminal/engine`. The view (`Terminal.tsx`) renders output and forwards input.

```ts
execute(input: string, session: Session, ctx: EngineContext): Result
// Result = { lines: OutputLine[]; session: Session; effects: Effect[] }
// Effect = { type: 'open-app'; appId: AppId; param?: string } | { type: 'clear' } | { type: 'set-theme'; … }
```

- **Fixed allowlist**, registered in one table. An unknown command returns a "command not found" line. There is no dynamic lookup, no plugin loading, no `eval`, no `Function`, no dynamic `import()` driven by input.
- **Virtual filesystem** is built at startup from `content/`. It is read-only. Path resolution is a pure function and rejects traversal outside the virtual root.
- **No real execution.** The engine imports nothing from Node or the DOM, and performs no `fetch`. Side effects are returned as typed `Effect` values that the view applies to stores (e.g. `open-app`). The engine never imports a store.
- **Output is data**, rendered as React text nodes. No `dangerouslySetInnerHTML`. Links are rendered from a typed `{ text, href }` line type after `href` is validated against the URL policy (§10).
- Current portfolio command allowlist: `help`, `whoami`, `about`, `projects`, `projects --all`, `education`, `skills`, `experience`, `career`, `contact`, `neofetch`, and `clear`. Commands are simulated locally and display only data from `content/`.
- `neofetch` is a portfolio display command only: its identity data comes from `content/`, and its host/session details are static application facts. It performs no host inspection.
- Every command output derives from `content/` or from the command itself. Nothing is fabricated.

## 10. Security

- **No dynamic code**: no `eval`, `new Function`, string-based timers, or inline event-handler strings. ESLint bans them (`no-eval`, `no-new-func`, `no-implied-eval`).
- **No untrusted HTML**: `dangerouslySetInnerHTML` is banned by lint. All content is rendered as React nodes.
- **URL policy** (`lib/safeUrl.ts`): outbound links allow `https:`, `mailto:`, and validated international `tel:` numbers. External web links use `rel="noopener noreferrer"` and `target="_blank"`.
- **Hash input** is validated against the grammar in §7 before use.
- **Security headers** in `vercel.json`: `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (deny camera, microphone, geolocation), `X-Frame-Options: DENY` (or CSP `frame-ancestors 'none'`).
- **CSP baseline** (to be validated in Phase 0 against the real build): `default-src 'self'; script-src 'self'; style-src 'self'; style-src-attr 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'`. `style-src-attr 'unsafe-inline'` is expected because Motion and drag transforms set inline `style` attributes. Scripts remain strict.
- **Dependencies**: minimal, version-locked, `npm audit` in CI.
- **Persistence**: `localStorage` stores settings and optional high scores only. No personal data, no tokens.

## 11. Performance

- Each app is its own lazy chunk. Future interactive lab modules should be loaded only when launched.
- The initial bundle contains the shell, design system, stores, and the registry. It excludes all app code, the terminal engine, and all games.
- Fonts are self-hosted (Fontsource), subsetted, and `font-display: swap`.
- CRT overlays remain CSS-only. The standalone, decorative `src/os/effects/DigitalRain.tsx` canvas is the sole v1 Canvas exception; it pauses when hidden or reduced motion is requested. No WebGL or 3D in v1.
- Budget targets are in [REQUIREMENTS.md](./REQUIREMENTS.md) (NFR-PERF).

## 12. Accessibility architecture

- Landmarks: the shell exposes `main`/`nav` regions. Each window is `role="dialog"` (non-modal) with `aria-labelledby` pointing to its title.
- Focus management: opening a window moves focus into it. Closing restores focus to the opener.
- Live region for non-visual feedback (e.g. "Projects window opened").
- Reduced motion: `useReducedMotion` merges the OS preference with the user setting. When on, Motion transitions become instant and CRT flicker is disabled.
- Status is never conveyed by color alone.
- Full details and acceptance criteria are in REQUIREMENTS.md (NFR-A11Y).

## 13. Build and deploy

- `npm run build` produces `dist/`; `public/CNAME` is copied into the artifact for the custom domain.
- Vite uses `base: '/'` for the custom-domain root.
- Node version: 22.x, constrained by `package.json#engines` and the GitHub Actions workflow.
- GitHub Actions validates dependencies, lint, typecheck, tests, formatting and build before deploying the Pages artifact.
