# BOUHDIDA — Requirements

> Status: **Proposed, pending approval.**
> IDs are stable. Reference them in commits, tests, and PROGRESS.md.

## 1. Product summary

BOUHDIDA is an interactive, cybersecurity-themed personal portfolio for **Omar Bouhdida**, an engineering student specializing in Cloud Computing and Cybersecurity. It presents as a hybrid of a retro CRT operating system, a modern SOC workstation, and a Linux-inspired desktop. It is inspired by the desktop experience of slimane.me; no code, assets, or layout from that site are copied.

## 2. Goals and non-goals

**Goals**

- Present Omar's real profile, projects, education, and skills in an engaging, explorable way.
- Work well on desktop and mobile.
- Be fast, accessible, secure, maintainable, and free to host.

**Non-goals for v1**

- Backend, database, authentication, analytics requiring a server, or a contact form.
- 3D rendering or WebGL.
- Real command execution of any kind.
- Blog or CMS.
- Multi-instance windows per app.

## 3. Content rule (applies to every requirement)

**CR-1** All personal facts, project descriptions, dates, achievements, certifications, and results come from typed modules in `src/content/`, supplied or approved by Omar.
**CR-2** No fact is invented, inferred, or "plausibly filled in". Missing data renders an explicit empty state, not placeholder prose.
**CR-3** Skill levels, percentages, ratings, and metrics are shown only if Omar supplies them.

## 4. Functional requirements

### 4.1 Desktop and window management (os/)

| ID       | Requirement                                                                                                                                 |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| FR-OS-01 | Desktop shows one icon per registered app (10), keyboard navigable, activated by double-click, Enter, or single tap on touch.               |
| FR-OS-02 | Opening an app creates a window; apps are single-instance, so opening again focuses the existing window.                                    |
| FR-OS-03 | Windows can be focused, moved, resized, minimized, maximized/restored, and closed.                                                          |
| FR-OS-04 | Z-order is derived from the window `order` array; the focused window is always frontmost.                                                   |
| FR-OS-05 | Moving and resizing use Pointer Events and pure geometry functions; windows never leave the desktop bounds so the title bar is unreachable. |
| FR-OS-06 | Each window enforces its app's minimum size.                                                                                                |
| FR-OS-07 | Taskbar shows a start menu, open windows (with minimized state), clock, and tray toggles (CRT effect, reduced motion).                      |
| FR-OS-08 | A skippable boot sequence runs once per browser session. It is skipped when the URL targets an app.                                         |
| FR-OS-09 | Context menu on the desktop offers actions drawn only from implemented features (e.g. open app, toggle CRT).                                |
| FR-OS-10 | An error boundary isolates app failures: one crashing app shows an error state in its window and does not take down the shell.              |
| FR-OS-11 | Each app shows a loading state while its chunk loads.                                                                                       |

### 4.2 Routing

| ID       | Requirement                                                                                     |
| -------- | ----------------------------------------------------------------------------------------------- |
| FR-RT-01 | Hash deep links follow the grammar in ARCHITECTURE §7.                                          |
| FR-RT-02 | Window state and URL never diverge: the store is the only source of truth, the hash is derived. |
| FR-RT-03 | Loading `#/<appId>` opens that app; `#/<appId>/<param>` opens it with the sub-route.            |
| FR-RT-04 | Invalid hashes normalise to the desktop route without errors.                                   |
| FR-RT-05 | Editing the hash manually, or Back/Forward, updates windows accordingly.                        |

### 4.3 Mobile

| ID       | Requirement                                                                         |
| -------- | ----------------------------------------------------------------------------------- |
| FR-MB-01 | Below 768 px, apps render full-screen in a dedicated presenter.                     |
| FR-MB-02 | A bottom navigation provides a launcher grid and back/close.                        |
| FR-MB-03 | Window state is preserved when crossing the breakpoint.                             |
| FR-MB-04 | Layout respects `100dvh` and safe-area insets. Touch targets are at least 44×44 px. |
| FR-MB-05 | No hover-only interactions; all functionality is reachable by touch.                |

### 4.4 Applications

Content-driven apps render from `src/content/`. Field lists below are the contract; the content itself is supplied by Omar.

| ID       | App            | Requirement                                                                                                                                                 |
| -------- | -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FR-AP-ID | Identity.exe   | Shows the cybersecurity and cloud profile, academic direction and approved interests from typed content modules.                                            |
| FR-AP-PR | Projects.exe   | List and detail view from `content/projects.ts` with title, summary, technologies, repository links, status and supplied scope. Empty state if no projects. |
| FR-AP-ED | Education.exe  | Timeline from `content/education.ts`; distinguishes completed and ongoing records.                                                                          |
| FR-AP-SK | Skills.exe     | Skills grouped by category from `content/skills.ts`. No proficiency visuals unless supplied (CR-3).                                                         |
| FR-AP-EX | Experience.exe | Verified professional experience from `content/experience.ts`; show a clear empty state if no verified records are available.                               |
| FR-AP-TM | Terminal.exe   | Simulated terminal per FR-TM below.                                                                                                                         |
| FR-AP-CA | Career.exe     | Cybersecurity and cloud internship objectives from typed content; objectives are not employment history.                                                    |
| FR-AP-CT | Contact.exe    | Approved email, telephone, LinkedIn and GitHub links from `content/contact.ts`. No form. Links validated by the URL policy.                                 |

### 4.5 Terminal (FR-TM)

| ID       | Requirement                                                                                                     |
| -------- | --------------------------------------------------------------------------------------------------------------- |
| FR-TM-01 | Commands come from a fixed allowlist (ARCHITECTURE §9). Unknown input returns "command not found".              |
| FR-TM-02 | No `eval`, no `Function`, no real shell, no network, no filesystem access, no dynamic import driven by input.   |
| FR-TM-03 | Virtual read-only filesystem generated from `content/`; path traversal outside the virtual root is impossible.  |
| FR-TM-04 | Command history (up/down), tab completion for commands and paths, `clear`, Ctrl+L.                              |
| FR-TM-05 | Output is rendered as text nodes; links use validated `{text, href}` values.                                    |
| FR-TM-06 | Opening apps from the terminal (`open <app>`) works via typed effects, not direct store access from the engine. |
| FR-TM-07 | Input length is capped; very long output is truncated safely.                                                   |
| FR-TM-08 | On mobile, the terminal works with the on-screen keyboard and offers tappable command suggestions.              |
| FR-TM-09 | Screen-reader users get output announced via an appropriate live region, without re-reading the whole history.  |

Supported portfolio commands: `help`, `whoami`, `about`, `projects`, `projects --all`,
`education`, `skills`, `experience`, `career`, `contact`, `neofetch`, and `clear`.

### 4.6 Settings

| ID       | Requirement                                                                                   |
| -------- | --------------------------------------------------------------------------------------------- |
| FR-ST-01 | CRT overlay can be toggled; the choice persists.                                              |
| FR-ST-02 | Reduced motion follows `prefers-reduced-motion` and can be overridden by the user.            |
| FR-ST-03 | Persisted settings are versioned and validated. Corrupt data falls back to defaults silently. |

## 5. Non-functional requirements

### 5.1 Performance (NFR-PERF)

Targets are verified on a production build with Lighthouse (mobile profile) and the bundle analyzer. They are goals to measure against, not guarantees.

| ID          | Target                                                                                                         |
| ----------- | -------------------------------------------------------------------------------------------------------------- |
| NFR-PERF-01 | Initial JS (gzip) for shell + registry: **≤ 150 KB**. Each app chunk is loaded only on demand.                 |
| NFR-PERF-02 | Lighthouse Performance ≥ 90 mobile, ≥ 95 desktop.                                                              |
| NFR-PERF-03 | LCP ≤ 2.5 s, CLS ≤ 0.1, INP ≤ 200 ms on a mid-range mobile profile.                                            |
| NFR-PERF-04 | Dragging and resizing stay smooth (no store writes per pointer move).                                          |
| NFR-PERF-05 | Future interactive lab modules are loaded only when launched; the current Labs app is an explicit empty state. |
| NFR-PERF-06 | Fonts self-hosted and subsetted; no third-party requests at runtime.                                           |

### 5.2 Accessibility (NFR-A11Y)

Target: **WCAG 2.2 AA**.

| ID          | Requirement                                                                                                                       |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------- |
| NFR-A11Y-01 | Everything operable by keyboard: no keyboard traps, logical tab order, visible focus ring on every interactive element.           |
| NFR-A11Y-02 | Text contrast ≥ 4.5:1 (normal) / 3:1 (large). Control borders and icons ≥ 3:1. Verified for every token pair (see DESIGN_SYSTEM). |
| NFR-A11Y-03 | `prefers-reduced-motion` respected; CRT flicker and non-essential animation disabled; a user override exists.                     |
| NFR-A11Y-04 | Windows expose correct roles, names, and states; title-bar buttons have accessible names.                                         |
| NFR-A11Y-05 | Focus moves into an opened window and returns to the opener on close.                                                             |
| NFR-A11Y-06 | Status is never color-only.                                                                                                       |
| NFR-A11Y-07 | Drag/resize have keyboard equivalents (ARCHITECTURE §6).                                                                          |
| NFR-A11Y-08 | Text remains readable with CRT effects enabled; effects are optional.                                                             |
| NFR-A11Y-09 | Content reflows without horizontal scroll at 320 px width and supports 200% zoom.                                                 |
| NFR-A11Y-10 | Verified with automated checks plus a manual keyboard and screen-reader pass in Phase 8.                                          |

### 5.3 Security (NFR-SEC)

| ID         | Requirement                                                                                |
| ---------- | ------------------------------------------------------------------------------------------ |
| NFR-SEC-01 | No `eval`, `new Function`, or string timers; enforced by lint.                             |
| NFR-SEC-02 | No `dangerouslySetInnerHTML`; enforced by lint.                                            |
| NFR-SEC-03 | Outbound URLs limited to `https:` and `mailto:`; external links use `noopener noreferrer`. |
| NFR-SEC-04 | Security headers and CSP configured in `vercel.json` and verified on the deployed preview. |
| NFR-SEC-05 | Terminal command execution is allowlist-only and side-effect-free (returns typed effects). |
| NFR-SEC-06 | Hash and persisted-storage inputs are treated as untrusted and validated.                  |
| NFR-SEC-07 | `npm audit` clean at high severity in CI; dependency set kept minimal.                     |

### 5.4 Compatibility

| ID          | Requirement                                                                                         |
| ----------- | --------------------------------------------------------------------------------------------------- |
| NFR-COMP-01 | Latest two versions of Chrome, Edge, Firefox, Safari (desktop), plus iOS Safari and Android Chrome. |
| NFR-COMP-02 | Works without a mouse (keyboard) and without a keyboard (touch).                                    |
| NFR-COMP-03 | Graceful behavior if `localStorage` is unavailable.                                                 |

### 5.5 Maintainability (NFR-MNT)

| ID         | Requirement                                                                        |
| ---------- | ---------------------------------------------------------------------------------- |
| NFR-MNT-01 | TypeScript strict mode; no `any` without a justifying comment.                     |
| NFR-MNT-02 | Layer boundaries enforced by lint (ARCHITECTURE §2).                               |
| NFR-MNT-03 | Reuse `ui/` primitives; no duplicate component implementations.                    |
| NFR-MNT-04 | Pure logic (geometry, hash routing, terminal engine, VFS) has unit tests.          |
| NFR-MNT-05 | Docs updated in the same change as behavior (PROGRESS.md at the end of each task). |

### 5.6 Cost

**NFR-COST-01** Operates on free tiers only (GitHub Pages and GitHub Actions for this public repository). No paid services in v1.

## 6. Acceptance criteria by phase

Each phase in DEVELOPMENT_ROADMAP.md has an exit checklist. A phase is complete only when:

1. Its listed requirements are implemented.
2. Typecheck, lint, format check, and tests pass **when actually run** (results recorded in PROGRESS.md).
3. No unrelated functionality was changed.
4. Docs reflect the change.

## 7. Open questions (need Omar's input)

| #    | Question                                                                                                  | Needed by |
| ---- | --------------------------------------------------------------------------------------------------------- | --------- |
| OQ-1 | Which lab modules, if any, should be added after content and scope are supplied?                          | Phase 7   |
| OQ-2 | Confirm the listed English, French and Italian B1 language levels before final publication.               | Phase 5   |
| OQ-3 | Confirm the EUKLYDIA role, responsibilities and dates before publishing experience details.               | Phase 5   |
| OQ-4 | Is the site English only, or EN/FR? (affects content types; CV exists in both languages.)                 | Phase 0   |
| OQ-5 | Error/destructive state color: the palette has no red. Proposal is amber plus icon plus text. Acceptable? | Phase 1   |
| OQ-6 | Final hex values for the palette (provisional values in DESIGN_SYSTEM).                                   | Phase 1   |
| OQ-7 | Custom domain, or default `*.vercel.app` for v1?                                                          | Phase 8   |
| OQ-8 | Analytics: none in v1 (assumed). Confirm.                                                                 | Phase 8   |
