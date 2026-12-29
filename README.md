# Eon Salon — Unisex & Beauty

Client-review website built with React, TypeScript, Vite and Tailwind CSS. The app uses hash routing and is configured for the GitHub Pages project site at `https://prasadadsul21.github.io/EonSalonPune/`.

## Local development

Requirements: Node.js 20+ (npm included).

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Services use an image-led discovery grid and category-specific detail pages; Pricing remains a separate searchable full rate card. Both read the same catalogue in `src/data/business.ts`. Supplied service photos are mapped by category in `src/data/categoryImages.ts`. The appointment cart stores service/variant selections only in browser local storage; customer details are not retained there.

## Source structure

```text
src/
  app/                 Application routes and shared site layout
  components/          Reusable brand, icon, and section-heading UI
  data/                Central business, service, and pricing catalogue
  features/
    appointment/       Appointment enquiry form and WhatsApp message flow
    cart/              Cart persistence, state hook, and cart interactions
    catalogue/         Shared services and pricing catalogue UI
  pages/               Home, contact, gallery, and not-found pages
  main.tsx             React entry point and hash router
  styles.css           Global design tokens, responsive rules, and component styles
```

Keep business facts and rate-card entries in `src/data/business.ts`. Pages should compose feature components; reusable visual primitives belong in `src/components/`, while state and business workflows stay grouped by feature.

## Validation and production build

```sh
npm run typecheck
npm run build
npm run preview
```

Production output is written to `dist/`. Vite’s `base` remains `/EonSalonPune/`; hash routing supports direct links and refresh on GitHub Pages. Logo assets are imported from `src/data` so Vite fingerprints them and preserves the project-site base path. The favicon is served from `public/favicon.svg`.

## Appointment flow

1. Add service variants from Services or Pricing to the Appointment Basket.
2. The basket prevents duplicates and persists while browsing/reloading.
3. A total is shown only when all selected rates are classified as fixed; otherwise the salon is asked to confirm pricing.
4. Enter name, mobile, preferred date/time, and optional requirements.
5. Review the generated WhatsApp message before opening it. Opening WhatsApp is not a reservation; the salon must confirm the request.

The supplied contact in the latest business brief is normalized for WhatsApp as `918299190223` (country code plus 10-digit national mobile number, without `+` or domestic trunk prefix). Customer-facing address wording uses the latest brief; the earlier rate-card address is retained in configuration because its wording differs and still needs owner confirmation.

## GitHub Pages deployment

1. Merge only approved, buildable changes into `main`.
2. In GitHub repository **Settings → Pages**, select **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds and deploys `dist/` on approved `main` updates.
4. Review the deployment at `https://prasadadsul21.github.io/EonSalonPune/`.

No merge or deployment was made for this refinement.

### Troubleshooting

- **Missing assets:** preserve the `/EonSalonPune/` base and verify GitHub Pages uses the Actions workflow.
- **Old content:** inspect the latest Actions run and hard-refresh after it succeeds.
- **WhatsApp does not open:** allow pop-ups for the site. The app never confirms an appointment; the salon must reply.
- **Unexpected pricing estimate:** rates marked “from” or “confirm basis” intentionally prevent a fixed basket total.
- **Address or price wording:** see `docs/requirements-feedback-log.md`; preserve the printed source terminology until owner confirmation.

## Review documentation

- `docs/client-review-checklist.md` — customer journey and responsive review steps.
- `docs/requirements-feedback-log.md` — confirmed inputs, open confirmations and change history.
- `docs/image-asset-inventory.md` — supplied logo assets and intended category-photo briefs.
- `docs/future-backend-roadmap.md` — future backend options; no backend is required by this static Pages build.

Keep `main` as the stable review deployment branch, `develop` for integration, and `feature/*` for scoped work. Do not publish unfinished changes.
