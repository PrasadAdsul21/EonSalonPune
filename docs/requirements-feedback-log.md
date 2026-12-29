# Requirements and feedback log

## Confirmed requirements

| Area | Requirement | Status |
| --- | --- | --- |
| Stack and hosting | React, TypeScript, Vite, GitHub Pages project site `/EonSalonPune/` | Existing configuration retained; hash routing remains Pages-compatible |
| Catalogue | Services and pricing must share the source rate-card catalogue | Implemented in `src/data/business.ts`; 16 categories and every transcribed line/variant |
| Enquiry | Name, mobile, service, preferred date/time, optional requirements; no false booking claims | Implemented; date floor is today; confirmed hours are checked only when configured |
| WhatsApp | Include preferred date/time; send only to verified salon number | Message preview generated; outbound sending gated until owner confirms number |
| Design | Supplied identity and classic black/ivory/white/subtle gold palette | Implemented visual direction; logo asset is assessed, owner approval pending |
| Responsive | One application across mobile/tablet/desktop, accessible controls, no overflow | Responsive CSS implemented; viewport review checklist retained |
| Deployment | Do not merge/publish without approval | Not published by this refinement |

## Pending owner confirmations

| Fact | Evidence / issue | Current handling |
| --- | --- | --- |
| Verified WhatsApp number | Existing config contains 9763556066; rate card prints 8299190223 and 8467063143 | No number displayed or used; outbound send disabled |
| Phone/contact details | Conflicting printed and existing numbers | Withheld from customer-facing pages |
| Address | Rate card prints Eon Salon, Near Indra National School, Devkar Hostel, Shani Mandir Road, Bhumkar Chowk, Tathwade, Pune - 411033 | Retained as source evidence only; not publicly asserted as confirmed |
| Operating hours | No confirmed schedule supplied | No hours displayed; preferred time is request-only |
| Currency | No currency symbol on supplied rate card | Amounts displayed as transcribed, without symbol |
| Printed terms | `onwords`, `Pre Stric`, `Shot To Mid`, `Per Locks`, package wording and spellings need clarification | Retained near relevant prices and flagged in review copy |
| Logo / photos | Supplied PDF is logo artwork, not a font; no separate salon photo assets | Brand styling represented; owner photography still needed |
| Service approval | All services and prices visually transcribed from supplied card | Owner should verify accuracy and approve public rate card |

## Owner feedback

| Date | Feedback / request | Impact analysis | Decision | Status |
| --- | --- | --- | --- | --- |
| 2026-12-29 | Approve rate-card and brand refinement; facts pending | Catalogue, service/pricing views, appointment form, public contact copy, and visual system | Implement supplied source data; keep disputed facts gated | Implemented locally; confirmation items remain pending |

## Change and release history

| Date | Change | Status |
| --- | --- | --- |
| 2026-12-29 | Replaced illustrative catalogue with rate-card-derived categories, services, rates, variants, and conditions; added preferred date/time, service preselection, and WhatsApp message preview | Typecheck and production build run; not published |

## Future enhancements

- Confirm the ambiguous rate-card terms and currency display.
- Add owner-approved logo/image exports and salon photography.
- Enable WhatsApp only after recipient number verification.
- Add a backend only if the owner approves real booking, privacy, and operational requirements.
- See `future-backend-roadmap.md` for staged backend options.
