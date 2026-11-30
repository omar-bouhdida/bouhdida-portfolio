# OMAR.OS — Development Progress

> Central development tracking document.
>
> Last updated: 2026-11-30  
> Project owner: Omar Bouhdida  
> Current phase: Phase 0 — Tooling and Foundation  
> Overall status: Documentation prepared; implementation not started.

---

## 1. Project Status

| Item                      | Status         |
| ------------------------- | -------------- |
| Project concept           | Documented     |
| Requirements              | Draft prepared |
| Architecture              | Draft prepared |
| Design system             | Draft prepared |
| Technical decisions       | Recorded       |
| Development roadmap       | Prepared       |
| Content guide             | Prepared       |
| Repository implementation | Not started    |
| Automated tests           | Not configured |
| CI/CD                     | Not configured |
| Deployment                | Not configured |

**Important:** Documentation preparation does not count as implementation completion. No feature, test, deployment or acceptance criterion is marked complete without evidence.

---

## 2. Phase Overview

| Phase | Name                   | Status      | Completion |
| ----- | ---------------------- | ----------- | ---------: |
| 0     | Tooling and foundation | Not started |         0% |
| 1     | Design system          | Not started |         0% |
| 2     | Window manager core    | Not started |         0% |
| 3     | Shell and routing      | Not started |         0% |
| 4     | Mobile presenter       | Not started |         0% |
| 5     | Content-driven apps    | Blocked     |         0% |
| 6     | Terminal               | Not started |         0% |
| 7     | Arcade                 | Blocked     |         0% |
| 8     | Hardening and launch   | Not started |         0% |

Percentages are based on verified task completion, not time spent or code volume.

---

# 3. Phase Tracking

## Phase 0 — Tooling and Foundation

**Status:** Not started  
**Objective:** Establish a reproducible, secure and testable development environment.

### Task checklist

- [ ] 0.1 Scaffold Vite + React + TypeScript in strict mode.
- [ ] 0.1 Pin dependencies and configure `.nvmrc` and `engines`.
- [ ] 0.2 Install Tailwind CSS v4 using `@tailwindcss/vite`.
- [ ] 0.2 Create `tokens.css` and `index.css`.
- [ ] 0.3 Configure ESLint 9 flat configuration.
- [ ] 0.3 Configure type-aware ESLint rules.
- [ ] 0.3 Configure React Hooks and JSX accessibility rules.
- [ ] 0.3 Add security lint restrictions.
- [ ] 0.3 Configure architectural import boundaries.
- [ ] 0.3 Configure Prettier.
- [ ] 0.4 Configure Vitest, Testing Library and jsdom.
- [ ] 0.4 Configure V8 coverage.
- [ ] 0.4 Create and execute an initial smoke test.
- [ ] 0.5 Configure `@/` path aliases across Vite, TypeScript and Vitest.
- [ ] 0.6 Create `vercel.json` with security headers and CSP baseline.
- [ ] 0.6 Configure GitHub Actions CI.
- [ ] 0.7 Create the project folder structure.
- [ ] 0.7 Add useful README stubs where needed.

### Verification

- [ ] `npm run typecheck`
- [ ] `npm run lint`
- [ ] `npm run format:check`
- [ ] `npm run test`
- [ ] `npm run build`
- [ ] `npm audit`
- [ ] Vercel preview deployment succeeds.
- [ ] Security headers are present.
- [ ] No CSP violations in the browser console.

**Exit criteria:** All required checks pass, the blank application builds and deploys successfully, and security headers are verified.

---

## Phase 1 — Design System

**Status:** Not started  
**Objective:** Build the reusable visual and interaction foundation.

### Task checklist

- [ ] 1.1 Finalize and approve the color palette.
- [ ] 1.1 Implement semantic CSS variables.
- [ ] 1.1 Configure Tailwind theme mappings.
- [ ] 1.1 Add automated contrast tests.
- [ ] 1.2 Integrate the selected self-hosted font.
- [ ] 1.2 Configure typography and spacing.
- [ ] 1.2 Implement focus-visible styles.
- [ ] 1.2 Configure reduced-motion behavior.
- [ ] 1.3 Implement Button.
- [ ] 1.3 Implement IconButton.
- [ ] 1.3 Implement Panel.
- [ ] 1.3 Implement Badge and StatusChip.
- [ ] 1.3 Implement Tabs.
- [ ] 1.3 Implement ProgressBar.
- [ ] 1.3 Implement Kbd.
- [ ] 1.3 Implement Tooltip.
- [ ] 1.3 Implement Dialog.
- [ ] 1.3 Implement Link.
- [ ] 1.3 Implement EmptyState.
- [ ] 1.3 Implement Skeleton.
- [ ] 1.3 Add component tests.
- [ ] 1.4 Implement CRT overlay.
- [ ] 1.4 Implement CRT toggle and reduced-motion handling.
- [ ] 1.5 Create development-only component preview page.

### Verification

- [ ] All components support keyboard interaction.
- [ ] Accessible names and ARIA behavior are tested.
- [ ] Color contrast tests pass.
- [ ] CRT overlay preserves readability.
- [ ] Reduced-motion behavior is verified.

**Exit criteria:** All design-system primitives are implemented, tested and accessible.

---

## Phase 2 — Window Manager Core

**Status:** Not started  
**Objective:** Implement the core desktop window management system.

### Task checklist

- [ ] 2.1 Implement `lib/geometry.ts`.
- [ ] 2.1 Implement `clampRect`.
- [ ] 2.1 Implement drag geometry.
- [ ] 2.1 Implement resize geometry for each edge.
- [ ] 2.1 Implement minimum-size constraints.
- [ ] 2.1 Implement maximize and restore geometry.
- [ ] 2.1 Add exhaustive geometry tests.
- [ ] 2.2 Implement Zustand `windowStore`.
- [ ] 2.2 Implement open and single-instance behavior.
- [ ] 2.2 Implement close and focus actions.
- [ ] 2.2 Implement minimize and maximize actions.
- [ ] 2.2 Implement move and resize actions.
- [ ] 2.2 Implement application parameters.
- [ ] 2.2 Test window order and focus behavior.
- [ ] 2.3 Implement `useDrag` using Pointer Events.
- [ ] 2.4 Implement WindowFrame.
- [ ] 2.4 Implement TitleBar.
- [ ] 2.4 Implement resize handles.
- [ ] 2.4 Implement keyboard movement and resizing.
- [ ] 2.4 Implement focus management.
- [ ] 2.5 Implement application registry and types.
- [ ] 2.5 Create a dummy application for testing.

### Verification

- [ ] Window opens and closes.
- [ ] Window can be moved.
- [ ] Window can be resized.
- [ ] Window can be minimized and restored.
- [ ] Window can be maximized and restored.
- [ ] Single-instance behavior works.
- [ ] Mouse, touch and keyboard interactions work.
- [ ] Geometry and store tests pass.

**Exit criteria:** A fully functional and tested dummy window can be managed through mouse, touch and keyboard.

---

## Phase 3 — Shell and Routing

**Status:** Not started  
**Objective:** Implement the desktop environment and URL synchronization.

### Task checklist

- [ ] 3.1 Implement Desktop.
- [ ] 3.1 Implement DesktopIcon.
- [ ] 3.1 Implement Wallpaper.
- [ ] 3.1 Implement icon selection and keyboard navigation.
- [ ] 3.2 Implement Taskbar.
- [ ] 3.2 Implement StartMenu.
- [ ] 3.2 Implement Clock.
- [ ] 3.2 Implement tray toggles.
- [ ] 3.2 Implement `settingsStore`.
- [ ] 3.3 Implement `lib/hashRoute.ts`.
- [ ] 3.3 Implement hash parsing.
- [ ] 3.3 Implement hash formatting.
- [ ] 3.3 Test malformed and hostile inputs.
- [ ] 3.4 Implement store-to-hash synchronization.
- [ ] 3.4 Implement hash-to-store synchronization.
- [ ] 3.4 Test routing convergence.
- [ ] 3.5 Implement BootScreen.
- [ ] 3.5 Implement once-per-session behavior.
- [ ] 3.5 Implement skip and deep-link behavior.
- [ ] 3.6 Implement per-window error boundaries.
- [ ] 3.6 Implement Suspense loading fallbacks.
- [ ] 3.6 Implement ContextMenu.

### Verification

- [ ] Applications open from desktop icons.
- [ ] Applications open from StartMenu.
- [ ] URL hash represents the focused application.
- [ ] Deep links open the correct application.
- [ ] Invalid hashes normalize safely.
- [ ] No routing feedback loops.
- [ ] Keyboard-only shell operation works.

**Exit criteria:** The desktop shell and routing system work together reliably.

---

## Phase 4 — Mobile Presenter

**Status:** Not started  
**Objective:** Provide a dedicated mobile experience without losing desktop application state.

### Task checklist

- [ ] 4.1 Implement `useMediaQuery`.
- [ ] 4.1 Implement the 768 px presenter switch.
- [ ] 4.2 Implement MobileAppScreen.
- [ ] 4.2 Implement MobileNav.
- [ ] 4.2 Implement launcher grid.
- [ ] 4.2 Implement back and close navigation.
- [ ] 4.3 Preserve window state across breakpoint changes.
- [ ] 4.3 Configure `100dvh`.
- [ ] 4.3 Configure safe-area insets.
- [ ] 4.4 Perform responsive shell review.
- [ ] 4.4 Verify on iOS Safari.
- [ ] 4.4 Verify on Android Chrome.

### Verification

- [ ] Applications render full-screen on mobile.
- [ ] Navigation works through touch.
- [ ] State survives orientation and breakpoint changes.
- [ ] No horizontal scrolling at 320 px.
- [ ] Touch targets satisfy the 44 × 44 px requirement.

**Exit criteria:** The mobile experience is fully usable and preserves application state.

---

## Phase 5 — Content-Driven Applications

**Status:** Blocked on content approval  
**Objective:** Populate the portfolio using verified personal information.

### Task checklist

- [ ] 5.1 Define content types.
- [ ] 5.1 Implement content validation tests.
- [ ] 5.1 Validate unique IDs.
- [ ] 5.1 Validate external URLs.
- [ ] 5.1 Validate required fields.
- [ ] 5.1 Validate referenced public files.
- [ ] 5.2 Implement Identity.exe.
- [ ] 5.3 Implement Education.exe.
- [ ] 5.4 Implement Skills.exe.
- [ ] 5.5 Implement Projects.exe.
- [ ] 5.5 Implement project list and detail views.
- [ ] 5.5 Integrate project sub-routes.
- [ ] 5.6 Implement Contact.exe.
- [ ] 5.6 Implement email copy functionality.
- [ ] 5.6 Integrate approved CV files and contact links.
- [ ] Review every content string with Omar.

### Required content from Omar

- [ ] Approved display name and headline.
- [ ] Professional summary.
- [ ] Project descriptions and verified technologies.
- [ ] Academic background.
- [ ] Verified certifications.
- [ ] Technical skill categories.
- [ ] Public email address.
- [ ] LinkedIn URL.
- [ ] GitHub URL.
- [ ] Approved CV PDF files.
- [ ] Language selection: English or English/French.

### Verification

- [ ] No invented personal information.
- [ ] Missing content produces EmptyState.
- [ ] All external links pass URL validation.
- [ ] All content tests pass.
- [ ] Keyboard and accessibility tests pass.

**Exit criteria:** All five content-driven applications render only verified and approved information.

---

## Phase 6 — Simulated Terminal

**Status:** Not started  
**Objective:** Implement a safe and interactive simulated terminal.

### Task checklist

- [ ] 6.1 Implement tokenizer and parser.
- [ ] 6.1 Define session model.
- [ ] 6.1 Define result and effect types.
- [ ] 6.1 Add engine tests.
- [ ] 6.2 Generate virtual filesystem from content modules.
- [ ] 6.2 Implement path resolution.
- [ ] 6.2 Add traversal-rejection tests.
- [ ] 6.3 Implement approved terminal command allowlist.
- [ ] 6.3 Implement command-specific tests.
- [ ] 6.4 Implement autocomplete.
- [ ] 6.4 Implement command history.
- [ ] 6.5 Implement Terminal.tsx.
- [ ] 6.5 Implement output rendering.
- [ ] 6.5 Implement typed effect application.
- [ ] 6.5 Implement live-region announcements.
- [ ] 6.6 Implement mobile terminal affordances.
- [ ] 6.6 Implement tappable suggestions.
- [ ] 6.6 Verify on-screen keyboard behavior.

### Initial command allowlist

```text
help
about
whoami
ls
cd
pwd
cat
tree
open
clear
history
echo
date
theme
contact
projects
skills
education
sudo
```

The `sudo` command always refuses execution.

### Verification

- [ ] Unknown commands return command-not-found.
- [ ] No real shell execution.
- [ ] No `eval` or `Function`.
- [ ] No network or filesystem access.
- [ ] Virtual filesystem is read-only.
- [ ] Path traversal is rejected.
- [ ] Output is safely rendered as text.
- [ ] Input and output limits are enforced.
- [ ] All command tests pass.

**Exit criteria:** Terminal behavior is entirely allowlist-based, safe and tested.

---

## Phase 7 — Arcade

**Status:** Blocked on game selection  
**Objective:** Add optional interactive mini-games.

### Task checklist

- [ ] 7.1 Decide which games to include.
- [ ] 7.1 Implement Arcade launcher.
- [ ] 7.1 Define game manifest type.
- [ ] 7.2 Implement shared game utilities.
- [ ] 7.2 Implement game loop.
- [ ] 7.2 Implement keyboard and touch input.
- [ ] 7.2 Implement pause-on-blur/minimize behavior.
- [ ] 7.2 Test pure game logic.
- [ ] 7.3 Implement first selected game.
- [ ] 7.3 Lazy-load the game.
- [ ] 7.3 Implement keyboard and touch controls.
- [ ] 7.3 Implement optional high scores.
- [ ] 7.4 Add additional games individually.

### Verification

- [ ] Games load independently.
- [ ] Games are excluded from the initial bundle.
- [ ] Games pause when not visible.
- [ ] Touch and keyboard controls work.
- [ ] High scores are optional and safely persisted.

**Exit criteria:** The launcher and selected games work independently without affecting the core desktop.

---

## Phase 8 — Hardening and Launch

**Status:** Not started  
**Objective:** Validate the complete application before production release.

### Task checklist

- [ ] 8.1 Perform accessibility audit.
- [ ] 8.1 Run automated accessibility checks.
- [ ] 8.1 Perform manual keyboard testing.
- [ ] 8.1 Perform screen-reader testing.
- [ ] 8.2 Analyze production bundle.
- [ ] 8.2 Run Lighthouse.
- [ ] 8.2 Verify performance budgets.
- [ ] 8.3 Configure SEO metadata.
- [ ] 8.3 Configure Open Graph and Twitter metadata.
- [ ] 8.3 Add favicon.
- [ ] 8.3 Add noscript fallback.
- [ ] 8.4 Verify reduced-motion behavior.
- [ ] 8.4 Review CRT-off experience.
- [ ] 8.5 Perform security review.
- [ ] 8.5 Verify production CSP.
- [ ] 8.5 Verify security headers.
- [ ] 8.5 Run dependency audit.
- [ ] 8.6 Verify browser compatibility.
- [ ] 8.6 Test desktop and mobile devices.
- [ ] 8.7 Deploy production version.
- [ ] 8.7 Update final documentation.

### Verification

- [ ] All functional requirements verified.
- [ ] All non-functional requirements reviewed.
- [ ] Accessibility requirements verified.
- [ ] Performance targets measured.
- [ ] Security requirements verified.
- [ ] Browser compatibility verified.
- [ ] Production deployment successful.

**Exit criteria:** All requirements are verified, with results documented and production deployment completed.

---

# 4. Architecture Decision Tracking

Decisions are maintained in `docs/DECISIONS.md`.

| Decision | Description                             | Current status                      |
| -------- | --------------------------------------- | ----------------------------------- |
| D-001    | Static SPA, no backend                  | Accepted                            |
| D-002    | Four-layer architecture                 | Accepted                            |
| D-003    | Lazy-loaded application registry        | Accepted                            |
| D-004    | Vercel free-tier hosting                | Accepted                            |
| D-005    | Hash routing and single source of truth | Accepted                            |
| D-006    | Custom Pointer Events for drag/resize   | Accepted                            |
| D-007    | Zustand focused stores                  | Accepted                            |
| D-008    | Dedicated mobile presenter              | Accepted                            |
| D-009    | Safe simulated terminal                 | Accepted                            |
| D-010    | Contact through links only              | Accepted                            |
| D-011    | No 3D until core is stable              | Accepted                            |
| D-012    | CRT/SOC visual direction                | Direction accepted; colors proposed |
| D-013    | Typed content and no invented facts     | Accepted                            |
| D-014    | WCAG 2.2 AA target                      | Accepted                            |
| D-015    | Tailwind CSS v4                         | Accepted                            |
| D-016    | Minimal dependency policy               | Accepted                            |
| D-017    | TypeScript 6 and ESLint 9 pins          | Proposed                            |
| D-018    | Exact-pinned dependencies and lockfile  | Proposed                            |
| D-019    | Axe-based tests deferred                | Proposed                            |
| D-020    | Verify Motion and Lucide APIs           | Proposed                            |
| D-021    | Node.js 22 LTS                          | Proposed                            |

New decisions must be appended to `DECISIONS.md`. Existing decisions must not be silently rewritten.

---

# 5. Open Questions and Blockers

| ID   | Question                                                 | Required by | Status |
| ---- | -------------------------------------------------------- | ----------- | ------ |
| OQ-1 | Which arcade games should be included?                   | Phase 7     | Open   |
| OQ-2 | Final public email, LinkedIn, GitHub and CV files        | Phase 5     | Open   |
| OQ-3 | Verified identity, project, education and skills content | Phase 5     | Open   |
| OQ-4 | English only or English/French?                          | Phase 0     | Open   |
| OQ-5 | Is amber acceptable for errors and destructive states?   | Phase 1     | Open   |
| OQ-6 | Approve final palette hex values                         | Phase 1     | Open   |
| OQ-7 | Custom domain or default Vercel domain?                  | Phase 8     | Open   |
| OQ-8 | Confirm no analytics in v1                               | Phase 8     | Open   |

Additional technical checks:

- [ ] Verify Motion package API compatibility.
- [ ] Verify planned Lucide icon availability.
- [ ] Confirm dependency peer compatibility.
- [ ] Confirm exact-pinned versions against the approved lockfile.
- [ ] Validate CSP against the production build.

---

# 6. Test and Verification Log

Tests are recorded only after actual execution.

## Initial baseline

| Check                | Result  | Evidence      |
| -------------------- | ------- | ------------- |
| TypeScript typecheck | Not run | Not available |
| ESLint               | Not run | Not available |
| Prettier             | Not run | Not available |
| Vitest               | Not run | Not available |
| Production build     | Not run | Not available |
| npm audit            | Not run | Not available |
| Vercel deployment    | Not run | Not available |
| CSP verification     | Not run | Not available |

No test results are currently claimed as passing.

## Verification record template

For each task, record:

```text
Date:
Phase:
Task:
Files changed:

Implementation summary:

Commands executed:

Test results:
- Typecheck:
- Lint:
- Format:
- Tests:
- Build:
- Audit:

Manual verification:

Known issues:

Next action:
```

---

# 7. Change Log

| Date       | Change                                  | Status     |
| ---------- | --------------------------------------- | ---------- |
| 2026-11-30 | Initial project specifications prepared | Documented |
| 2026-11-30 | Architecture documentation added        | Documented |
| 2026-11-30 | Requirements documentation added        | Documented |
| 2026-11-30 | Design system documentation added       | Documented |
| 2026-11-30 | Development roadmap added               | Documented |
| 2026-11-30 | Content guide added                     | Documented |
| 2026-11-30 | Decision log added                      | Documented |
| 2026-11-30 | README and progress tracking prepared   | Documented |

---

# 8. Current Next Actions

The next implementation milestone is Phase 0.

1. [ ] Create the Git repository.
2. [ ] Add all project documentation.
3. [ ] Review and approve the proposed specifications.
4. [ ] Initialize Vite + React + TypeScript.
5. [ ] Configure Node.js 22 and dependency pins.
6. [ ] Configure Tailwind CSS v4.
7. [ ] Configure ESLint and Prettier.
8. [ ] Configure Vitest and Testing Library.
9. [ ] Configure GitHub Actions.
10. [ ] Configure Vercel and verify security headers.
11. [ ] Complete the Phase 0 acceptance checklist.

---

# 9. Development Rules

These rules apply to every implementation task.

1. Inspect relevant files before changing them.
2. Propose an implementation approach before coding.
3. Identify compatibility issues and dependencies.
4. Implement only the approved scope.
5. Do not introduce dependencies without justification and a decision record.
6. Do not invent personal information.
7. Write tests for new behavior.
8. Run the relevant quality checks.
9. Record actual results, not assumptions.
10. Update this file whenever a task changes project status.

A phase can only be marked complete when its acceptance criteria are satisfied and verified.

---

**Project:** OMAR.OS  
**Owner:** Omar Bouhdida  
**Tracking document:** PROGRESS.md  
**Current phase:** Phase 0 — Tooling and Foundation  
**Current implementation status:** Not started.
