# OMAR.OS — Content Guide

> Status: **Proposed, pending approval.**
> How personal content is stored, supplied, and verified. The type definitions below are **shapes only**. They contain no personal data.

## 1. Rules

1. **Omar supplies or approves all content.** The developer (or an AI assistant) never invents, infers, embellishes, or "plausibly fills in" facts.
2. **No invented specifics:** achievements, certifications, grades, dates, metrics, project outcomes, employers, technologies used, or proficiency levels.
3. **Missing means missing.** Optional fields are omitted. Required-but-absent content leaves the module empty and the app shows an `EmptyState`.
4. **Content lives only in `src/content/`**, as typed TypeScript. Components and the terminal read from it. They never contain hard-coded personal facts.
5. **Plain data only:** strings, numbers, arrays, objects. No JSX, no HTML strings. Text is rendered as text nodes.
6. **Every URL** must be `https:` or `mailto:` and pass the URL policy.
7. **Review gate:** each content file is reviewed line by line by Omar before it is merged. The PR or commit notes "content reviewed by Omar".

## 2. Files and shapes

These are proposals for the Phase 5.1 types. Field lists are minimal. A field is added only when Omar has data for it and a UI that needs it.

### `content/types.ts` (shared)

```ts
export type ExternalLink = {
  label: string;
  href: string;      // https: or mailto: only
};
```

### `content/identity.ts`

```ts
export type Identity = {
  name: string;
  headline?: string;       // supplied by Omar
  summary?: string;        // supplied by Omar
  location?: string;       // only if Omar wants it public
  details?: { label: string; value: string }[];
};
export const identity: Identity | null = null;
```

### `content/projects.ts`

```ts
export type Project = {
  id: string;                 // unique, slug: ^[a-z0-9-]{1,64}$ (used as hash param)
  title: string;
  summary: string;
  stack?: string[];           // only technologies Omar confirms
  links?: ExternalLink[];
  status?: string;            // free text supplied by Omar; no enum invented
  period?: string;            // as supplied
  highlights?: string[];      // only facts Omar confirms
};
export const projects: Project[] = [];
```

### `content/education.ts`

```ts
export type EducationEntry = {
  id: string;
  institution: string;
  program?: string;
  period?: string;           // as supplied
  notes?: string[];
};
export type Certification = {
  id: string;
  name: string;
  issuer?: string;
  date?: string;
  credentialUrl?: string;    // verifiable link if Omar has one
};
export const education: EducationEntry[] = [];
export const certifications: Certification[] = [];   // stays empty unless Omar supplies real ones
```

### `content/skills.ts`

```ts
export type SkillCategory = {
  id: string;
  label: string;
  skills: { name: string; note?: string }[];   // no levels/percentages unless Omar supplies them
};
export const skillCategories: SkillCategory[] = [];
```

### `content/contact.ts`

```ts
export type ContactInfo = {
  email?: string;             // address Omar approves for public display
  linkedin?: ExternalLink;
  github?: ExternalLink;
  cv?: { label: string; href: string; language?: string }[];   // files in /public
};
export const contact: ContactInfo | null = null;
```

The terminal's virtual filesystem is generated from these modules. There is no separate terminal content file.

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

## 5. Updating content

1. Edit the relevant file in `src/content/`.
2. Run `npm run test` (content tests) and `npm run typecheck`.
3. Check the affected app and the terminal output (`ls`, `cat`) for the change.
4. Record the change in PROGRESS.md.
