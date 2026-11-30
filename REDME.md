# OMAR.OS

> An interactive cybersecurity-themed personal portfolio built as a desktop operating system experience.

**OMAR.OS** is a personal portfolio for Omar Bouhdida, an engineering student specializing in Cloud Computing and Cybersecurity.

Instead of presenting information through a conventional portfolio website, OMAR.OS recreates a desktop operating system inspired by retro CRT computers, Linux environments, and modern Security Operations Center (SOC) workstations.

Visitors can explore projects, education, skills, identity, and contact information through independently managed desktop applications.

---

## 1. Project Overview

| Attribute | Description |
|---|---|
| Project | OMAR.OS |
| Type | Interactive personal portfolio |
| Owner | Omar Bouhdida |
| Primary domain | Cloud Computing & Cybersecurity |
| Frontend | React + TypeScript |
| Build tool | Vite |
| Styling | Tailwind CSS v4 |
| State management | Zustand |
| Animation | Motion |
| Testing | Vitest + Testing Library |
| Deployment | Vercel |
| Hosting cost | Free-tier target |
| Backend | None |

### Vision

Create a professional, memorable, and technically impressive portfolio that demonstrates both engineering skills and attention to software quality.

The experience combines:

- Retro CRT computer aesthetics.
- Modern SOC workstation interfaces.
- Linux-inspired desktop interactions.
- Independent application windows.
- An interactive simulated terminal.
- A responsive mobile experience.

**Design principle:** The SOC layer carries the information; the CRT layer carries the atmosphere. Atmosphere must never compromise readability.

---

## 2. Core Applications

The first version contains seven applications.

| Application | Purpose |
|---|---|
| Identity.exe | Personal profile and professional introduction |
| Projects.exe | Technical projects and development work |
| Education.exe | Academic background and certifications |
| Skills.exe | Technical skills organized by category |
| Terminal.exe | Simulated command-line interface |
| Arcade.exe | Launcher for interactive mini-games |
| Contact.exe | Email, LinkedIn, GitHub and CV links |

All applications are registered through a centralized application registry and loaded independently using React.lazy.

Each application supports the desktop window presenter and the dedicated mobile presenter.

---

## 3. Main Features

### Desktop Environment
- Interactive desktop with application icons.
- Draggable and resizable windows.
- Minimize, maximize, restore and close controls.
- Window focus and z-order management.
- Taskbar with running applications.
- Start menu and desktop context menu.
- Optional CRT visual effects.

### Simulated Terminal
- Fixed command allowlist.
- Command history and autocomplete.
- Virtual read-only filesystem.
- Application launching through typed effects.
- Safe text rendering.
- No real shell execution or filesystem access.

### Responsive Experience
- Desktop window manager for screens 768 px and above.
- Dedicated full-screen mobile application presenter below 768 px.
- Touch-friendly controls.
- State preservation across breakpoint changes.
- Safe-area and viewport-height support.

### Accessibility
- WCAG 2.2 AA target.
- Keyboard navigation.
- Visible focus indicators.
- Screen-reader-friendly controls.
- Reduced-motion support.
- Minimum touch targets of 44 × 44 px.

---

## 4. Technology Stack

| Layer | Technology |
|---|---|
| Language | TypeScript (strict mode) |
| UI | React |
| Build | Vite |
| Styling | Tailwind CSS v4 |
| State | Zustand |
| Animation | Motion (`motion/react`) |
| Icons | Lucide React |
| Testing | Vitest |
| Component testing | Testing Library |
| DOM environment | jsdom |
| Coverage | V8 |
| Linting | ESLint 9 |
| Formatting | Prettier |
| CI/CD | GitHub Actions |
| Hosting | Vercel |

Dependencies are kept minimal and versions are pinned. A committed `package-lock.json` provides reproducible installations.

Node.js 22 LTS is the target runtime.

---

## 5. Architecture

The project follows four architectural layers with downward-only dependencies.

```text
src/
│
├── app/
│   ├── App.tsx
│   ├── providers/
│   └── ErrorBoundary.tsx
│
├── os/
│   ├── desktop/
│   ├── windows/
│   ├── taskbar/
│   ├── registry/
│   ├── routing/
│   └── effects/
│
├── apps/
│   ├── identity/
│   ├── projects/
│   ├── education/
│   ├── skills/
│   ├── contact/
│   ├── terminal/
│   └── arcade/
│
├── stores/
│
├── content/
│
├── ui/
│
├── hooks/
│
├── lib/
│
├── styles/
│
└── test/
```

### Dependency direction

```text
apps/
  ↓
os/
  ↓
ui/
  ↓
content/ + lib/ + styles/
```

Architecture boundaries are enforced through ESLint.

### Important architectural decisions

- No backend or database in v1.
- No server-side rendering.
- No router library.
- Window store is the single source of truth for navigation.
- URL hash is synchronized with the focused application.
- Applications are single-instance.
- Window dragging and resizing use Pointer Events.
- Geometry calculations are pure TypeScript.
- Terminal commands use a fixed allowlist.
- Personal content is stored in typed modules.

See `docs/ARCHITECTURE.md` for the complete architecture.

---

## 6. Project Documentation

The `docs/` directory contains the project's specifications and technical decisions.

| Document | Description |
|---|---|
| `ARCHITECTURE.md` | System architecture and component boundaries |
| `REQUIREMENTS.md` | Functional and non-functional requirements |
| `DESIGN_SYSTEM.md` | Visual identity, colors, typography and components |
| `DEVELOPMENT_ROADMAP.md` | Implementation phases and acceptance criteria |
| `DECISIONS.md` | Architecture Decision Records |
| `CONTENT_GUIDE.md` | Personal content structure and validation rules |
| `PROGRESS.md` | Development progress and verification record |

These documents form the project's documentation baseline. Their proposed status and outstanding approval items must be resolved before treating the specifications as finalized.

---

## 7. Development Roadmap

Development is divided into nine phases.

| Phase | Description | Status |
|---|---|---|
| 0 | Tooling and foundation | Not started |
| 1 | Design system | Not started |
| 2 | Window manager core | Not started |
| 3 | Shell and routing | Not started |
| 4 | Mobile presenter | Not started |
| 5 | Content-driven applications | Blocked on content |
| 6 | Simulated terminal | Not started |
| 7 | Arcade | Blocked on game selection |
| 8 | Hardening and launch | Not started |

Each phase must satisfy its acceptance criteria before the next phase begins.

Refer to `docs/DEVELOPMENT_ROADMAP.md` for detailed tasks.

---

## 8. Getting Started

### Prerequisites

- Node.js 22 LTS.
- npm.
- Git.
- Visual Studio Code or another TypeScript-compatible editor.

### Clone the repository

```bash
git clone <YOUR_REPOSITORY_URL>
cd omar-os
```

### Install dependencies

Once the package manifest and lockfile have been created:

```bash
npm ci
```

### Start development

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

The production output is generated in:

```text
dist/
```

### Run quality checks

The following scripts are part of the planned Phase 0 configuration:

```bash
npm run typecheck
npm run lint
npm run format:check
npm run test
npm run build
npm audit
```

These commands become available as their corresponding scripts and configurations are implemented.

---

## 9. Quality and Security Standards

OMAR.OS follows a security-first development approach.

### Security requirements

- No `eval()` or `new Function()`.
- No dynamically executed terminal commands.
- No `dangerouslySetInnerHTML`.
- No untrusted HTML rendering.
- External links restricted to HTTPS and mailto.
- External links use `noopener noreferrer`.
- URL hash inputs are validated.
- Persistent settings are versioned and validated.
- Security headers and Content Security Policy are configured.
- Dependencies are audited.
- No personal information or authentication tokens stored in localStorage.

### Performance targets

- Initial JavaScript bundle (gzip): maximum 150 KB.
- Lighthouse Performance: at least 90 on mobile and 95 on desktop.
- LCP: maximum 2.5 seconds.
- CLS: maximum 0.1.
- INP: maximum 200 ms.

These are targets to verify against a production build, not assumed results.

### Accessibility

Target: WCAG 2.2 AA.

All interactive components must support keyboard operation, visible focus states, accessible naming and reduced motion.

---

## 10. Deployment

The application is designed for deployment on Vercel's free tier.

Deployment characteristics:

- Static Vite production build.
- No backend infrastructure.
- No database.
- No serverless functions.
- Security headers configured in `vercel.json`.
- Continuous integration through GitHub Actions.
- Preview deployments before production release.

The production deployment is considered complete only after security headers, CSP, accessibility and performance requirements have been verified.

---

## 11. Content Integrity

All personal information must be supplied or explicitly approved by Omar.

The project must never invent:

- Achievements.
- Certifications.
- Grades.
- Professional experience.
- Project results.
- Performance metrics.
- Technical proficiency levels.
- Employment history.

Missing information must remain missing and be represented through appropriate empty states.

All personal content lives in `src/content/` as typed TypeScript data.

See `docs/CONTENT_GUIDE.md`.

---

## 12. Development Philosophy

OMAR.OS prioritizes:

1. Quality over speed.
2. Maintainability over unnecessary complexity.
3. Security by design.
4. Accessibility from the beginning.
5. Minimal dependencies.
6. Reproducible builds.
7. Testable and documented implementations.
8. Verified results rather than assumed completion.

Each implementation task follows three steps:

- Before: inspect files, propose the approach and identify compatibility risks.
- During: implement only the approved scope.
- After: document changes, explain implementation, run tests and record results.

---

## 13. License and Ownership

OMAR.OS is a personal portfolio project owned by Omar Bouhdida.

Third-party dependencies, fonts and assets remain subject to their respective licenses.

A public repository license must be selected explicitly before distribution.

---

**Project:** OMAR.OS  
**Owner:** Omar Bouhdida  
**Documentation baseline:** 2026-11-30  
**Current implementation phase:** Phase 0 pending start.