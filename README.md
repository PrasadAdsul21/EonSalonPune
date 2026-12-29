# EonSalon · client review site

A responsive React, TypeScript, Vite, and Tailwind CSS application for the EonSalon customer journey. The app uses hash routing and is configured for the GitHub Pages project site at `https://prasadadsul21.github.io/EonSalonPune/`.

> **Review preview:** services and amounts are transcribed from the supplied rate card; currency and several printed terms need owner confirmation. Address, hours, phone, social links, and the verified WhatsApp number are pending. WhatsApp sending stays disabled until the owner confirms the number.

## Local development

Requirements: Node.js 20.20.2 or another compatible Node.js 20+ release (npm is included).

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. The app uses `HashRouter`, so local and Pages navigation use URLs such as `/#/services`.

## Production build

```sh
npm run typecheck
npm run build
npm run preview
```

The output is written to `dist/`. Vite’s base path is set to `/EonSalonPune/`; keep it unchanged for this repository’s Pages project site. For a different project-site repository, update the `base` value in `vite.config.ts`.

## GitHub Pages deployment

1. Push the approved project to the GitHub repository and merge approved site changes into `main`.
2. In **Settings → Pages → Build and deployment**, select **GitHub Actions** as the source.
3. The workflow in `.github/workflows/deploy.yml` installs dependencies, type-checks/builds via `npm run build`, and deploys `dist/` on each push to `main` (or on manual dispatch).
4. Open `https://prasadadsul21.github.io/EonSalonPune/`. Pages serves HTTPS automatically. Hash routes support refresh and direct client-side navigation without server-side routing.

### Troubleshooting

- **404 or missing assets:** confirm the Pages project base is `/EonSalonPune/`, and Pages is set to **GitHub Actions**. Do not set Pages to a root-only `/(account).github.io` path.
- **Old content:** check the latest Actions run and hard-refresh the browser after a successful deployment.
- **Actions cannot deploy:** verify Pages is enabled and the workflow has `pages: write` and `id-token: write` permissions. Confirm environment deployment protection settings permit the `github-pages` environment.
- **Links refresh incorrectly:** keep `HashRouter`; do not replace it with server-dependent browser routing on Pages.
- **Enquiry action is unavailable:** add the salon’s verified WhatsApp business number to `src/data/business.ts` as 8–15 international digits without spaces or `+`. Never use an unverified personal number.
- **Rate values are unclear:** the source rate card has no currency symbol and includes terms with uncertain spelling/scope. Confirm them with the owner before applying edits or currency formatting.

## Updating salon content

Edit `src/data/business.ts`. It centralizes business contact settings, hours, service categories and prices. The rate-card entries feed both Services and Pricing and flow to appointment choices. Empty contact/hour settings intentionally mean “not confirmed”; do not fill them with guesses.

## Client review and feedback

Use `docs/client-review-checklist.md` for the owner walkthrough and `docs/requirements-feedback-log.md` to record confirmed requirements, pending facts, requests, completed changes, and release history. Record the owner’s words and date, then analyze impact before implementation. Keep stable client-review changes on `main`; integrate active work in `develop`; use `feature/*` for individual changes.

## Folder map

```text
src/
  data/business.ts       Central business and catalogue configuration
  App.tsx                Shared shell, navigation, pages, and enquiry flow
  styles.css             Responsive design system and page styling
  main.tsx               React entry point and HashRouter
.github/workflows/
  deploy.yml             Build and deploy approved main-branch updates
docs/
  client-review-checklist.md
  requirements-feedback-log.md
  future-backend-roadmap.md
.azure/project-plan.md   Owner-approved implementation plan
```

## Branch workflow

- `main`: stable, approved client-review version; Pages deploys from here.
- `develop`: active integration branch.
- `feature/*`: focused changes (for example `feature/appointment-enquiry`).

Merge only reviewed, buildable changes to `main`. Do not push incomplete review work to the deployment branch.
