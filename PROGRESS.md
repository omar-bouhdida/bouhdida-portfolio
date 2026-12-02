# OMAR.OS — Development Progress

> Central development tracking document.
>
> Last updated: 2026-12-02
> Project owner: Omar Bouhdida  
> Current phase: Phase 5 — Content-driven portfolio
> Overall status: The workstation, eight cybersecurity-focused application modules, centralized portfolio content, and safe simulated terminal are implemented; broader OS and launch requirements remain.

---

## 1. Project Status

| Item                      | Status                                          |
| ------------------------- | ----------------------------------------------- |
| Project concept           | Documented                                      |
| Requirements              | Draft prepared                                  |
| Architecture              | Draft prepared                                  |
| Design system             | Draft prepared                                  |
| Technical decisions       | Recorded                                        |
| Development roadmap       | Prepared                                        |
| Content guide             | Prepared                                        |
| Repository implementation | Implemented for the current portfolio milestone |
| Automated tests           | Configured; 41 tests passing                    |
| CI/CD                     | GitHub Pages workflow prepared; awaiting push   |
| Deployment                | Prepared; not yet deployed                      |

**Important:** Documentation preparation does not count as implementation completion. No feature, test, deployment or acceptance criterion is marked complete without evidence.

---

## 2. Phase Overview

| Phase | Name                   | Status                                               | Completion |
| ----- | ---------------------- | ---------------------------------------------------- | ---------: |
| 0     | Tooling and foundation | In progress                                          |          — |
| 1     | Design system          | In progress                                          |          — |
| 2     | Window manager core    | Not started                                          |          — |
| 3     | Shell and routing      | In progress; current shell has no hash routing       |          — |
| 4     | Mobile presenter       | In progress; responsive application previews exist   |          — |
| 5     | Content-driven apps    | Implemented for the current eight-app registry       |          — |
| 6     | Simulated terminal     | Implemented with a safe content-backed allowlist     |          — |
| 7     | Labs                   | Future module; no lab content or games are available |          — |
| 8     | Hardening and launch   | Pages workflow prepared; deployment pending approval |          — |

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
- [x] 0.6 Configure the GitHub Pages deployment workflow for Node.js 22.
- [ ] 0.7 Create the project folder structure.
- [ ] 0.7 Add useful README stubs where needed.

### Verification

- [x] `npm run typecheck`
- [x] `npm run lint`
- [x] `npm run format:check`
- [x] `npm run test`
- [x] `npm run build`
- [ ] `npm audit`
- [ ] GitHub Pages workflow succeeds after the approved push and Pages source setup.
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

### Current simulated terminal command allowlist

```text
help
whoami
about
projects
projects --all
education
skills
certifications
experience
career
contact
neofetch
clear
```

All commands read the typed portfolio modules or display static local simulation details. No real shell, host filesystem, or network access is available.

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

## Phase 7 — Labs

**Status:** Future module
**Objective:** Add only owner-approved, implemented lab experiences. The current LABS.exe preview is an explicit empty state; no games are available.

### Task checklist

- [ ] 7.1 Define lab content and scope from approved information.
- [ ] 7.2 Implement selected modules with accessible keyboard and touch interactions.
- [ ] 7.3 Load interactive modules on demand and respect reduced-motion behavior.

**Exit criteria:** Only implemented and verified modules are presented as available.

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
| D-004    | Vercel free-tier hosting                | Superseded by D-025                 |
| D-025    | GitHub Pages custom-domain deployment   | Accepted                            |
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

| ID   | Question                                                 | Required by | Status                                     |
| ---- | -------------------------------------------------------- | ----------- | ------------------------------------------ |
| OQ-1 | Which lab modules, if any, should be added?              | Phase 7     | Open                                       |
| OQ-2 | Confirm the listed English, French and Italian B1 levels | Phase 5     | Open                                       |
| OQ-3 | Confirm EUKLYDIA role, responsibilities and dates        | Phase 5     | Open                                       |
| OQ-4 | English only or English/French?                          | Phase 0     | Open                                       |
| OQ-5 | Is amber acceptable for errors and destructive states?   | Phase 1     | Open                                       |
| OQ-6 | Approve final palette hex values                         | Phase 1     | Open                                       |
| OQ-7 | Custom domain or default Vercel domain?                  | Phase 8     | Answered: bouhdida.me; Pages setup pending |
| OQ-8 | Confirm no analytics in v1                               | Phase 8     | Open                                       |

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

| Check                   | Result  | Evidence                                      |
| ----------------------- | ------- | --------------------------------------------- |
| TypeScript typecheck    | Not run | Not available                                 |
| ESLint                  | Not run | Not available                                 |
| Prettier                | Not run | Not available                                 |
| Vitest                  | Not run | Not available                                 |
| Production build        | Not run | Not available                                 |
| npm audit               | Not run | Not available                                 |
| GitHub Pages deployment | Pending | Requires approved push and Pages source setup |
| CSP verification        | Not run | Not available                                 |

No test results are currently claimed as passing.

## Comprehensive portfolio expansion — 2026-12-01

Added typed profile, education, experience, projects, skills, certifications,
languages, activities, career and contact content. The ten registered application
previews and allowlisted terminal commands consume these shared records. Public
repository links, project statuses, planned concepts, language-verification state and
the EUKLYDIA details-pending state are displayed without inventing missing information.
Repository inspection confirmed that Project-todo-ui provides task creation, listing,
editing and deletion through a locally configured API; the API implementation is not
included in that repository.

Commands executed:

- `npm run typecheck` — passed.
- `npm run lint` — passed.
- `npm run test` — passed; 7 test files, 39 tests.
- `npm run build` — passed.
- `npm run format:check` — passed.

Manual verification:

- Confirmed all ten launchers and the Projects detail preview in the browser.
- Confirmed `projects --all` prints the shared project records and planned/proposed labels.
- At a 375 px mobile viewport, the document and app preview had no horizontal overflow.

Owner confirmation still needed for the listed B1 language levels and EUKLYDIA role,
responsibilities and dates.

## Portfolio content implementation — 2026-11-30 (initial content set)

The documented identity is centralized in typed content modules and consumed by the
terminal commands and all seven application previews. Project, education, detailed
skills, and contact records remain empty because the approved source documentation does
not provide those details. Previews and terminal commands state this explicitly.

Commands executed:

- `npm run typecheck` — passed.
- `npm run lint` — passed.
- `npm run test` — passed; 7 test files, 31 tests.
- `npm run build` — passed.
- `npm run format:check` — passed.

Manual verification:

- Checked all seven application previews in the desktop browser; each showed its
  documented content or an explicit empty state.
- Checked the About command and the Skills preview.
- At a 390 px mobile viewport, the page had no horizontal overflow and the app preview
  fit within the viewport.

Remaining content requires Omar's review and additional supplied or approved project,
education, skills, and contact details.

## Public contact and proposal content update — 2026-11-30 (before completion)

Added the user-supplied public contact links and the CYBERTRACK and AegisOps records to
the typed content modules. Both project previews and the `projects` command display the
provided statuses, scope, and proposal labels; neither project is presented as
implemented or deployed. Education, certifications, and a detailed skills inventory
were not yet supplied at this point.

Commands executed:

- `npm run typecheck` — passed.
- `npm run lint` — passed.
- `npm run test` — passed; 7 test files, 35 tests.
- `npm run build` — passed.
- `npm run format:check` — passed.

Manual verification:

- Checked the project command and both project records in the application preview.
- Verified the mailto, LinkedIn, and GitHub links and their safe external-link attributes.
- At a 390 px mobile viewport, the page had no horizontal overflow; the project preview
  fit the viewport and its content remained vertically scrollable.

## Portfolio content completion — 2026-11-30

Added the supplied education profile and categorized skills, plus three academic
project records. All five project records now share typed content used by both the
terminal command and the Projects application. Each record has an accessible detail
view, with proposed technologies distinguished from technologies used. Arcade remains
registered as Arcade.exe, marked as a future module, and has no games configured.

Commands executed:

- `npm run typecheck` — passed.
- `npm run lint` — passed.
- `npm run test` — passed; 7 test files, 37 tests.
- `npm run build` — passed.
- `npm run format:check` — passed.

Manual verification:

- Confirmed `education` and `skills` terminal commands return the populated modules.
- Opened all five project detail views and verified their statuses and proposal labels.
- At a 390 px mobile viewport, the page had no horizontal overflow and project details
  remained vertically scrollable. No browser runtime errors occurred.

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

| Date       | Change                                                     | Status     |
| ---------- | ---------------------------------------------------------- | ---------- |
| 2026-11-30 | Initial project specifications prepared                    | Documented |
| 2026-11-30 | Architecture documentation added                           | Documented |
| 2026-11-30 | Requirements documentation added                           | Documented |
| 2026-11-30 | Design system documentation added                          | Documented |
| 2026-11-30 | Development roadmap added                                  | Documented |
| 2026-11-30 | Content guide added                                        | Documented |
| 2026-11-30 | Decision log added                                         | Documented |
| 2026-11-30 | README and progress tracking prepared                      | Documented |
| 2026-11-30 | Typed content modules and data-driven previews implemented | Verified   |
| 2026-11-30 | Public contact links and proposed project records added    | Verified   |
| 2026-11-30 | Education, skills, and academic project content completed  | Verified   |
| 2026-12-01 | Comprehensive profile and ten-app content expansion        | Verified   |

---

# 8. Current Next Actions

The next work is remaining OS architecture and launch hardening, plus owner review of
the explicitly pending language and EUKLYDIA details.

1. [ ] Confirm language levels and EUKLYDIA experience details.
2. [ ] Continue the planned window manager and routing architecture.
3. [ ] Complete accessibility, performance, security and browser compatibility audits.
4. [ ] Add Labs content only after its scope is approved and implemented.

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
**Current phase:** Phase 5 — Content-driven portfolio
**Current implementation status:** Current portfolio milestone verified; longer-term OS roadmap remains in progress.
