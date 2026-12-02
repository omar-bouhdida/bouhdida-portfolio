# BOUHDIDA — Design System

> Status: **Current direction.** Palette reflects the BOUHDIDA workstation design.

## 1. Visual identity

A hybrid of two worlds:

- **Retro CRT computer:** phosphor glow, scanlines, monospace type, boot sequence, hard-edged windows.
- **Modern SOC workstation:** dense, structured panels, status chips, tabular data, restrained color, clear hierarchy.

Principle: **the SOC layer carries the information, the CRT layer carries the atmosphere.** Atmosphere never costs legibility, and every effect is optional.

## 2. Color

Palette: near-black green, deep green, electric cyan, phosphor green, restrained amber.

### 2.1 Current tokens

| Token              | Hex       | Role                                                             |
| ------------------ | --------- | ---------------------------------------------------------------- |
| `--bg-base`        | `#030805` | Near-black green, desktop background                             |
| `--terminal-bg`    | `#07130B` | Deep green, terminal background                                  |
| `--surface`        | `#101A25` | Window and panel background                                      |
| `--surface-raised` | `#172432` | Charcoal-navy, title bars, menus, hover                          |
| `--border-subtle`  | `#263746` | Decorative separators (no contrast requirement)                  |
| `--border-control` | `#637B8F` | Borders of interactive controls and focus-adjacent edges (≥ 3:1) |
| `--text`           | `#E5F1F5` | Primary text                                                     |
| `--text-muted`     | `#8DA2B1` | Secondary text                                                   |
| `--accent`         | `#55D6E8` | Electric cyan, primary accent, links, focus ring, selection      |
| `--success`        | `#65E6A5` | Phosphor green, terminal output, "online/ok" status              |
| `--warning`        | `#F0BD69` | Restrained amber, warnings, errors (with icon + text), sparingly |
| `--on-accent`      | `#030805` | Text placed on solid accent/success/warning fills                |

Usage rules:

- **Cyan is the single primary accent.** Green is for terminal/"system alive" semantics. Amber is rare: a screen should rarely show more than a few amber elements.
- Charcoal and navy do structural work; the three bright colors never fill large areas.
- Never rely on color alone. Pair with an icon, text label, or shape.
- No red in the palette. Errors use amber plus an icon plus explicit text (OQ-5).

### 2.2 Contrast (computed)

Ratios computed with the WCAG relative-luminance formula for the current token values.

| Foreground                            | on `--bg-base`        | on `--terminal-bg` | on `--surface` | on `--surface-raised` | Requirement |
| ------------------------------------- | --------------------- | ------------------ | -------------- | --------------------- | ----------- |
| `--text`                              | 17.52                 | 16.47              | 15.24          | 13.66                 | ≥ 4.5 ✅    |
| `--text-muted`                        | 7.62                  | 7.17               | 6.63           | 5.94                  | ≥ 4.5 ✅    |
| `--accent`                            | 11.69                 | 10.99              | 10.17          | 9.12                  | ≥ 4.5 ✅    |
| `--success`                           | 12.89                 | 12.12              | 11.21          | 10.05                 | ≥ 4.5 ✅    |
| `--warning`                           | 11.71                 | 11.01              | 10.19          | 9.13                  | ≥ 4.5 ✅    |
| `--border-control`                    | 4.57                  | 4.30               | 3.98           | 3.57                  | ≥ 3.0 ✅    |
| `--on-accent` on cyan / green / amber | 11.69 / 12.89 / 11.71 | n/a                | n/a            | n/a                   | ≥ 4.5 ✅    |

`--border-subtle` is decorative only. It is **not** used to delimit an interactive control. These numbers are re-verified whenever a token changes, and a unit test for token pairs is added in Phase 1.

### 2.3 Theme variants (later)

Tokens are semantic, so variants (e.g. amber phosphor) are a token swap, not a rewrite. v1 ships one theme. The terminal `theme` command and `settingsStore.theme` are reserved for variants but not built until approved.

## 3. Typography

- **Monospace-first.** One self-hosted monospace family for UI and content (candidate: JetBrains Mono via `@fontsource-variable/jetbrains-mono`). Confirm in Phase 1; licensing is OFL.
- System sans-serif fallback stack for long-form paragraphs is allowed if readability testing shows monospace hurts it. Decision deferred to Phase 1 with a preview.
- Scale (rem): 0.75 / 0.875 / 1 / 1.125 / 1.25 / 1.5 / 2. Body is 1 rem (16 px). Line height 1.5 for body, 1.25 for headings.
- Minimum text size 12 px, used only for meta labels. Body text never smaller than 14 px.
- Tabular numerals for data and clock.

## 4. Spacing, shape, elevation

- 4 px spacing base: 4, 8, 12, 16, 24, 32, 48.
- **Hard edges**: radius 0–2 px for windows and panels (retro), slightly softer (4 px) for chips and buttons. One radius token set, no per-component invention.
- Elevation by border and subtle glow, not blur-heavy shadows. Focused window: cyan-tinted outer glow; unfocused: none.
- 1 px borders, 2 px for focus.

## 5. Motion

Motion (the library) is used for window open, close, and minimize only.

| Transition   | Duration                | Notes                         |
| ------------ | ----------------------- | ----------------------------- |
| Window open  | 160 ms                  | scale 0.98 → 1, opacity 0 → 1 |
| Window close | 120 ms                  | reverse                       |
| Minimize     | 180 ms                  | to taskbar button position    |
| Boot lines   | typed, ~1.5–2.5 s total | always skippable              |

- Under reduced motion (OS setting or user override): all of the above become instant, boot text appears without typing, and CRT flicker is off.
- No parallax or fake system activity. The optional digital-rain canvas and cursor blink are disabled under reduced motion.

## 6. CRT and background effects

CRT treatment is layered with CSS and `pointer-events: none`:

1. Scanlines: repeating gradient at low opacity.
2. Vignette: radial gradient at the screen edges.
3. Phosphor glow: `text-shadow` on accent and success text only, small radius.
4. Optional flicker: very low-amplitude opacity animation.

The standalone digital-rain background is the sole Canvas exception in v1. It is decorative, sits behind the workstation, never captures pointer input, and pauses for hidden documents or `prefers-reduced-motion`. CRT overlays remain CSS-only; no other Canvas effects, WebGL, or 3D are in scope.

## 7. Components (`src/ui/`)

Built in-house; no component library.

| Component              | Notes                                                                                                                    |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `Button`, `IconButton` | Variants: primary (cyan), secondary, ghost. `IconButton` requires an accessible label. Min touch target 44 px on mobile. |
| `Panel`                | Titled container with `--surface`, optional header actions.                                                              |
| `Badge` / `StatusChip` | Always icon + label. Tones: neutral, accent, success, warning.                                                           |
| `Tabs`                 | Roving tabindex, arrow-key navigation, `role="tablist"`.                                                                 |
| `ProgressBar`          | Determinate/indeterminate, with accessible name and value.                                                               |
| `Kbd`                  | Keyboard hint display.                                                                                                   |
| `Tooltip`              | Opens on focus and hover; never the only place for essential info.                                                       |
| `Dialog`               | Focus trap, `Esc` to close, restores focus.                                                                              |
| `Link`                 | Applies the URL policy; external-link icon plus screen-reader text.                                                      |
| `EmptyState`           | Used wherever content arrays are empty (CR-2).                                                                           |
| `Skeleton`             | Loading state for lazy app chunks.                                                                                       |

Each primitive ships with: states (default, hover, focus-visible, active, disabled), a unit test for keyboard and ARIA behavior, and an entry on the Phase 1 preview page.

## 8. OS chrome

- **Window frame:** 1 px border, title bar in `--surface-raised`, title in `Name.exe` form, controls (minimize, maximize/restore, close) as real buttons right-aligned.
- **Focused vs unfocused:** focused has accent border and glow, unfocused uses `--border-subtle` and muted title.
- **Desktop icons:** Lucide icon over label, selection outline in accent, 44 px minimum target.
- **Taskbar:** bottom on desktop; start menu at left, running windows center, tray and clock right.
- **Mobile nav:** bottom bar with launcher grid and back/close, 48 px height plus safe-area inset.

## 9. Iconography

Lucide only, consistent 1.5–2 px stroke, sized from a fixed set (16, 20, 24). Icons that carry meaning always have an accessible name or adjacent text. Decorative icons use `aria-hidden`.

## 10. Focus and interaction states

- `:focus-visible` ring: 2 px `--accent` with 2 px offset against a `--bg-base` gap, so the ring is visible on every surface.
- Hover never the only indicator of interactivity.
- Disabled controls remain distinguishable by more than opacity.

## 11. Responsive rules

- Breakpoints: `sm` 480, `md` 768 (presenter switch), `lg` 1024.
- Apps adapt to their container using container queries, so the same component works in a resizable window and a full-screen mobile presenter.
- No horizontal scroll at 320 px.

## 12. Tailwind v4 integration

Tokens live as CSS custom properties in `styles/tokens.css` and are exposed through the `@theme` block in `index.css`, so utilities like `bg-surface`, `text-muted`, and `border-control` map to semantic tokens. Raw hex values are never used in components.
