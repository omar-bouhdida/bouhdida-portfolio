# BOUHDIDA — Personal Cybersecurity Workstation

BOUHDIDA is a static React, TypeScript, and Vite portfolio featuring a cybersecurity
workstation interface, a decorative digital-rain background, content-driven application
previews, and a safe simulated terminal.

## Local development

Use Node.js 22.x and npm:

```sh
npm ci
npm run dev
```

Run the project checks before proposing changes:

```sh
npm run lint
npm run typecheck
npm run test
npm run build
npm run format:check
```

## GitHub Pages deployment

The `master` branch deploys through
[`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml). The workflow can also
be started manually from the repository's Actions tab. It runs the project checks,
builds the site, and deploys the `dist/` artifact using GitHub Pages actions.

The custom domain is declared in [`public/CNAME`](./public/CNAME) and copied into the
build output. Configure the repository's Pages source to **GitHub Actions** and set up
the domain's DNS at the domain provider according to GitHub Pages' current custom-domain
instructions. Do not change nameservers as part of this deployment workflow.

The site should be considered deployed only after the Actions deployment succeeds and
the custom domain serves the expected site with a valid HTTPS certificate.
