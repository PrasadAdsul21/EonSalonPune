# Requirements and feedback log

## Status key

- **Confirmed** — explicitly included in the supplied project requirements.
- **Pending owner input** — must be supplied/approved by the salon owner.
- **Implemented** — present in this review build; still subject to owner validation.

## Confirmed requirements

| Area | Requirement | Status |
| --- | --- | --- |
| Stack | React, TypeScript, Vite, Tailwind CSS | Implemented |
| Routing/hosting | GitHub Pages project site at `/EonSalonPune/`; Pages-compatible direct navigation/refresh | Implemented with `HashRouter` |
| Experience | Responsive single app, customer journey, reusable UI and data-driven catalogue | Implemented; owner review pending |
| Enquiry | Validated service-preselected enquiry; no fake reservations, availability, or payments | Implemented; outbound action gated on number |
| Delivery | GitHub Actions deploy after approved `main` updates; HTTPS via Pages | Workflow configured; remote Pages state unverified |
| Workflow | `main` stable, `develop` integration, `feature/*` development | Documented; local work is on `develop` |
| Documentation | Requirements, owner feedback, change/release log, checklist, troubleshooting, backend roadmap | Implemented |

## Pending owner requirements / facts

| Item | Needed before | Current handling |
| --- | --- | --- |
| Verified WhatsApp business number | Enabling outbound appointment enquiry | Empty config; send is blocked with explanation |
| Address, phone, email, social links and hours | Final contact page | Marked pending, no invented values |
| Approved services, categories, durations, prices and terms | Pricing/service approval | Clearly labeled illustrative samples |
| Brand/logo approval | Final visual sign-off | Text/typographic concept only |
| Salon-owned photos and testimonial permissions | Final gallery/social proof | Inspiration images; no fabricated testimonials |
| Privacy and enquiry response wording | Final enquiry flow | Basic “enquiry, not confirmation” copy included for review |

## Owner feedback

No owner feedback has been recorded yet. Add dated entries below without overwriting prior decisions.

| Date | Feedback / request | Impact analysis | Decision | Status / release |
| --- | --- | --- | --- | --- |
| — | Awaiting first owner review | — | — | Pending |

## Requested changes and completed changes

Initial implementation is based on the supplied requirements. Record new requests here with an impact analysis before implementation.

| Date | Request | Impact / affected areas | Change | Status |
| --- | --- | --- | --- | --- |
| 2026-12-29 | Initial client-review application | Home, services, pricing, gallery, contact, enquiry, hosting and docs | Created the responsive review build, corrected a hero edge overflow, and verified service preselection/form gating | Implemented; production build and viewport checks pass; deployment pending |

## Release history

| Date | Release | Summary | Deployment status |
| --- | --- | --- | --- |
| 2026-12-29 | 0.1.0 review preview | First implementation; sample content and owner facts marked pending | Local production build verified; remote repository has no commits/branches, so not deployed |

## Future enhancements

- Replace review samples with owner-approved business information and content.
- Add a real backend only after the owner approves booking, privacy, and operational requirements.
- See `future-backend-roadmap.md` for staged options.
