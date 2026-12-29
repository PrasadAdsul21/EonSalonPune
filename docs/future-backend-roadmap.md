# Future backend integration roadmap

The current site is intentionally frontend-only and can be hosted on GitHub Pages. It does not store enquiries, check availability, create reservations, or process payments. The WhatsApp action is gated until a verified salon business number is configured.

## Stage 1 — review site (current)

- Centralized static business and service configuration.
- Validated enquiry data assembled into a WhatsApp message only when an owner-verified business number exists.
- The salon confirms appointments outside the site; the interface makes no reservation claim.

## Stage 2 — owner-approved enquiry handling

Before collecting data through a backend, agree on consent/privacy wording, retention, access, response ownership, and spam protection. Then choose an approved managed service (for example an Azure Function/API plus a suitable datastore) or a provider the owner already uses. Add environment-specific secrets/configuration outside the frontend bundle. Do not expose credentials in Vite variables.

## Stage 3 — real availability and reservations (only if requested)

- Define service duration, staff/room resources, operating hours, time zone, buffers, holidays, and conflict rules.
- Model enquiries separately from confirmed reservations and require an explicit confirmation process.
- Add idempotency, audit history, authorization, accessibility, error handling, and backups.
- Test concurrency and cancellation/rescheduling behavior before advertising real-time availability.

## Stage 4 — payments (only if requested)

Select a compliant payment provider and clarify deposits, refunds, cancellation policy, reconciliation, and support ownership. Keep card data entirely with the provider; never simulate successful payment in the static review app.
