# Requirements and feedback log

## Supplied / confirmed for this iteration

| Area | Detail | Implementation status |
| --- | --- | --- |
| Stack / Pages | Existing React, TypeScript, Vite and GitHub Pages project site | Existing `/EonSalonPune/` base and hash routing preserved |
| Rate card | Supplied nine-page rate-card PDF | One typed shared catalogue: 16 categories, 110 lines/variants |
| Business name | Eon Salon — Unisex & Beauty | Centralized in `src/data/business.ts` |
| Address | Eon Salon, Opposite Indira National School, Shani Mandir Rd, Tathawade, Pimpri-Chinchwad, Maharashtra 411033, India | Latest brief used on site; wording differs from the earlier rate card and should be owner-checked |
| Mobile | `08299190223` | Displayed as supplied; configured call number `+918299190223`, WhatsApp digits `918299190223` |
| Operating time | Every day, 9:00 AM–10:00 PM, Asia/Kolkata | Configured and used for preferred-time validation |
| Instagram / Maps | `eon_salon` and supplied Google Maps listing | Centralized and linked on homepage/contact/footer |
| Enquiry | Basket-based, multi-service; review message before WhatsApp | Implemented; not a reservation or payment flow |
| Logo | Two supplied PNG variants | Used directly in site; no text-only replacement |

The phone format follows the supplied `0` trunk prefix plus a 10-digit national number. TRAI describes Indian mobile numbers as 10 digits excluding country code; the configured international digits are country code 91 plus the 10-digit number. This checks format only, not active service/WhatsApp ownership.

## Remaining confirmations

| Item | Current handling |
| --- | --- |
| Address text | Latest brief is displayed. Earlier card says “Near Indra National School, Devkar Hostel…”; confirm exact final wording/directions. |
| Currency | The rate card has no currency symbol. Website keeps values unmarked and shows an estimate only for rates classified fixed. |
| Ambiguous rate terms | `onwords`, `Pre Stric`, `Shot To Mid`, `Per Locks`, and “3 Locks & 1 Locks Free” remain source-faithful and require owner interpretation. |
| Category photographs | 16 category images are now supplied in `src/data` and mapped to the service categories. Confirm owner approval/licensing and image-to-service pairing before publishing. |
| Google Maps | A listing/directions link and Contact-page iframe preview are present. The production build is valid; live iframe rendering on GitHub Pages still needs browser confirmation. |
| Google reviews | Public salon directories currently report 4.8/5, not 5.0; this has not been verified against the live Google listing. No five-star rating or review text is represented as confirmed. |
| On-site Google review feed | A live review feed requires owner-authorized Google Business Profile API access and secure credentials/backend. The client-review site has no API authorization or backend. |

## Owner feedback / impact log

| Date | Request | Impact | Decision / status |
| --- | --- | --- | --- |
| 2026-12-29 | Approve premium salon refinement, visiting-card homepage, supplied contact/social data, basket and WhatsApp enquiry flow | Business configuration, homepage, service/pricing catalogues, appointment flow, branding, responsive layout and docs | Approved and implemented locally; no deploy/merge |
| 2026-12-29 | Match the logo’s calligraphic italic identity, use the supplied logo as favicon, keep the top navigation fixed, add polished click feedback, label the basket “Cart” and the appointment action “Book Your Appointment”; show Google review context clearly | Typography, favicon, sticky header, route and cart feedback, CTA labels, and review section | Implemented locally. Full live Google reviews/media remain blocked on owner-authorized API access and backend; no review content was fabricated. |
| 2026-12-29 | Correct the requested display typeface from Calligraphic Script (Italic) to Black Chancery | Bundle and use the exact Black Chancery typeface for the header wordmark and homepage visiting-card display text | Implemented locally, then superseded by the next font preference; no deploy/merge |
| 2026-12-29 | Try Monotype Corsiva Italic or a very similar look-alike | Use the installed Monotype Corsiva on devices that have it; use Felipa as a web-loaded fallback for devices without it | Implemented locally; Monotype Corsiva is not redistributed; no deploy/merge |

## Release history

| Date | Version | Summary | Deployment |
| --- | --- | --- | --- |
| 2026-12-29 | 0.3.3 Monotype Corsiva preference | Monotype Corsiva Italic device font with Felipa chancery-style fallback; actual logo favicon, sticky navigation, tactile cart/route feedback, clearer appointment action and Google review access panel | `npm run typecheck` and `npm run build` passed; Monotype Corsiva verified available in local browser; no deployment |

## Future enhancements

- Add the 16 owner-approved/licensed service category photos from the asset inventory.
- Resolve address wording and rate-card terminology/currency.
- Consider backend booking only if the owner requires real reservation/availability management.
- See `future-backend-roadmap.md` for later integration options.
