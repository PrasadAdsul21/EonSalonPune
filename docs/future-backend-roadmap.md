# Future backend integration roadmap

The current site is intentionally frontend-only and can be hosted on GitHub Pages. It does not store enquiries, check availability, create reservations, or process payments. The WhatsApp action is gated until a verified salon business number is configured.

## Stage 1 — review site (current)

- Centralized static business and service configuration.
- Validated enquiry data assembled into a WhatsApp message only when an owner-verified business number exists.
- The salon confirms appointments outside the site; the interface makes no reservation claim.

## Stage 2 — owner-approved enquiry handling

Before collecting data through a backend, agree on consent/privacy wording, retention, access, response ownership, and spam protection. Then choose an approved managed service (for example an Azure Function/API plus a suitable datastore) or a provider the owner already uses. Add environment-specific secrets/configuration outside the frontend bundle. Do not expose credentials in Vite variables.

### Optional Google review feed

- A full live review list requires an owner-authorized Google Business Profile Reviews API connection (OAuth and approved Google Cloud project); GitHub Pages cannot safely hold the OAuth secret or refresh token.
- The official Reviews API is currently `v1alpha` and paginates up to 50 review records per request. It returns review text, reviewer attribution, and timestamps, not a dependable attachment relation for customer photos/videos.
- Google Places API can return a maximum of five reviews plus place photos, not the complete review history. Each displayed item needs author attribution and a direct source link, and Google Maps content must not be copied into a local static dataset.
- Until the salon authorizes an integration, the site links visitors to the official listing rather than presenting invented, stale, or copied review text/media.

## Stage 3 — real availability and reservations (only if requested)

- Define service duration, staff/room resources, operating hours, time zone, buffers, holidays, and conflict rules.
- Model enquiries separately from confirmed reservations and require an explicit confirmation process.
- Add idempotency, audit history, authorization, accessibility, error handling, and backups.
- Test concurrency and cancellation/rescheduling behavior before advertising real-time availability.

## Stage 4 — payments (only if requested)

Select a compliant payment provider and clarify deposits, refunds, cancellation policy, reconciliation, and support ownership. Keep card data entirely with the provider; never simulate successful payment in the static review app.
