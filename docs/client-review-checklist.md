# Eon Salon owner review checklist

Use the local preview during development or the deployed Pages URL after an approved release. This site collects appointment enquiries; it does not reserve appointments.

## Visiting-card homepage and contact

- [ ] Confirm the supplied logo is readable in the header, homepage visiting card and footer.
- [ ] Confirm the preferred address wording. The latest brief differs from the earlier rate-card transcription.
- [ ] Check the call number, Google Maps listing/directions/reviews link, Instagram profile and daily hours.
- [ ] Confirm the displayed time zone is Asia/Kolkata.
- [ ] Verify favicon appearance at 16×16 and 32×32.

## Catalogue and basket

- [ ] Confirm all 16 categories, 110 rate lines/variants and printed pricing conditions.
- [ ] Search/filter categories and open/close Services and Pricing sections; sections should start collapsed.
- [ ] Add services across categories, confirm duplicates are blocked, remove items, and refresh to verify basket persistence.
- [ ] Check an all-fixed basket total and a variable/confirm-first basket with no misleading fixed total.
- [ ] Review `docs/image-asset-inventory.md`; provide licensed/owner-approved photos for the listed category briefs.

## Appointment request

- [ ] Confirm required name/mobile/services/date/time validation.
- [ ] Confirm past dates and past times today (Asia/Kolkata) are rejected; requests outside 9:00 AM–10:00 PM are rejected.
- [ ] Review WhatsApp text, selected services, price estimate/confirmation note, date/time and additional notes before opening WhatsApp.
- [ ] Verify the destination number and send one real-world test only with owner authorization.
- [ ] Confirm the follow-up copy never implies a reservation was confirmed.

## Responsive review

- [ ] Check 320, 375, 390, 768, 1024, 1280, 1440 and 1920 px widths.
- [ ] Check mobile navigation, basket drawer, category accordions, pricing rows, form controls and the bottom action bar.
- [ ] Confirm no horizontal overflow, clipped controls or overlapping sticky elements.

## Feedback capture

Record date, page/component, requested outcome, priority, acceptance criteria, owner confirmation and implementation/release in `requirements-feedback-log.md`.
