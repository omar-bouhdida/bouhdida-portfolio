# BOUHDIDA — Content Guide

> Status: **Active.**
> How currently published personal content is stored, supplied, and verified. Content is kept in typed modules under `src/content/`.

## 1. Rules

1. **Omar supplies or approves all content.** The developer (or an AI assistant) never invents, infers, embellishes, or "plausibly fills in" facts.
2. **No invented specifics:** achievements, certifications, grades, dates, metrics, project outcomes, employers, technologies used, or proficiency levels.
3. **Missing means missing.** Optional fields are omitted. Required-but-absent content leaves the module empty and the app shows an `EmptyState`.
4. **Content lives only in `src/content/`**, as typed TypeScript. Components and the terminal read from it. They never contain hard-coded personal facts.
5. **Plain data only:** strings, numbers, arrays, objects. No JSX, no HTML strings. Text is rendered as text nodes.
6. **Every URL** must use a scheme allowed by `src/lib/safeUrl.ts` and pass its validation.
7. **Review gate:** each content file is reviewed line by line by Omar before it is merged. The PR or commit notes "content reviewed by Omar".

## 2. Typed content modules

Shared strict TypeScript shapes live in `content/types.ts`. Current content is split by
subject:

- `profile.ts` — name, brand, academic direction, positioning and professional interests.
- `education.ts` — completed and ongoing academic records.
- `experience.ts` — professional experience; unconfirmed entries have an explicit status.
- `projects.ts` — academic work, public repositories and proposed concepts with status,
  supplied technologies, scope, implementation details and approved links.
- `skills.ts` — skill categories and names only; no inferred levels.
- `career.ts` — cybersecurity and cloud internship target, duration and preferred start.
- `contact.ts` — approved public email and profile links.

The existing `identity.ts` is a compatibility re-export of `profile.ts`, not a second
source of profile facts. Application previews and the simulated terminal read the same
modules directly. Empty or pending data must render a clear status rather than invented
details. The terminal does not access a real filesystem.

## 3. Intake checklist for Omar

Provide as plain text or markdown. Anything left out stays out.

**Identity**

- [ ] Display name as it should appear
- [ ] One-line headline
- [ ] Short summary paragraph(s)
- [ ] Anything else you want public (location, languages, etc.)

**Projects** (per project)

- [ ] Title and one-paragraph summary
- [ ] Technologies actually used
- [ ] Repository / demo / write-up links
- [ ] Status and period
- [ ] Highlights you can stand behind (no unverifiable claims)

**Education**

- [ ] Institution, program, period
- [ ] Certifications that exist, with issuer, date, and a verification link if available

**Skills**

- [ ] Categories and the skills in each
- [ ] Whether to show levels (and if so, a scale you define)

**Contact**

- [ ] Public email address
- [ ] LinkedIn and GitHub URLs
- [ ] CV PDF file(s) and language(s)

**Site-level**

- [ ] Language(s): English only, or English/French
- [ ] Page title and description for sharing

## 4. Validation (automated, Phase 5.1)

Tests in `src/content/__tests__/` verify:

- IDs are unique within a collection and match `^[a-z0-9-]{1,64}$`.
- Every `href` parses as a URL, uses `https:` or `mailto:`, and passes the URL policy.
- Required strings are non-empty after trimming.
- No content string contains markup (`<`, `>`), `TODO`, `TBD`, `lorem`, or placeholder markers.
- Files referenced from `/public` (e.g. CV) exist.

These tests check form, not truth. Accuracy is Omar's review responsibility (rule 7).

## 5. Current publication scope

The public application registry contains eight modules: Identity, Education, Experience,
Projects, Skills, Career, Terminal and Contact. Certifications, languages, activities and
Labs are intentionally not published in the current portfolio scope. New public content
requires owner approval and a corresponding update to its centralized typed module.

## 6. Updating content

1. Edit the relevant file in `src/content/`.
2. Run `npm run test` (content tests) and `npm run typecheck`.
3. Check the affected app and the terminal output (`ls`, `cat`) for the change.
4. Record the change in PROGRESS.md.
