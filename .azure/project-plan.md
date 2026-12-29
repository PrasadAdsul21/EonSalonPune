# EonSalon client-review application plan

## Objective

Create a polished, responsive, executable customer-facing salon website for the EonSalon owner to review. Deploy it as a GitHub Pages project site at `https://prasadadsul21.github.io/EonSalonPune/` after the deployment branch is configured and changes are approved.

## Approved scope from the request

- React, TypeScript, Vite, Tailwind CSS, and hash-based routing compatible with GitHub Pages.
- Mobile-first layouts for 320px through 1920px, adaptive navigation, touch-friendly interactions, and no horizontal overflow.
- Customer journey: home, service catalogue/details, pricing, gallery, contact, and appointment enquiry.
- Centralized structured business configuration for salon identity, services/categories/prices, hours, gallery, testimonials, contact/social links, and enquiry settings.
- Reusable components and appointment calls to action across relevant sections and navigation.
- Validated enquiry form with service preselection that opens a WhatsApp enquiry; clearly state that an enquiry is not a confirmed reservation. Do not simulate availability, booking confirmation, or payment.
- GitHub Actions production build and GitHub Pages deployment, correct `/EonSalonPune/` base path, HTTPS through Pages, and instructions for local development, production builds, troubleshooting, and review.
- Project documentation for requirements, feedback/change tracking, release history, and a future backend integration roadmap.
- Simple `main` stable / `develop` integration / `feature/*` workflow guidance. Do not publish incomplete changes.

## Implementation approach

1. Confirm repository contents and branch state; preserve any existing work. The local checkout currently contains only Git metadata and no commits/files. The GitHub remote could not be read because network access to `github.com:443` failed.
2. Scaffold a clean Vite React/TypeScript project with stable compatible dependencies and a clear feature-oriented source structure.
3. Build the branded responsive customer journey and shared UI components, drawing repeated content only from centralized configuration.
4. Add the validated appointment enquiry flow and accessible WhatsApp message generation. Until the owner supplies a verified business WhatsApp number, keep it unset and disable/clearly explain the outbound action rather than sending to an invented number.
5. Configure Pages deployment for the `main` branch after merges, using hash routing and repository project-site base paths.
6. Add setup/deployment/troubleshooting and client feedback documentation, including the known pending owner facts.
7. Run the production build and available static validation; report exactly what was and was not verified. Do not claim deployment unless Pages deployment is actually confirmed.

## Assumptions and pending owner input

- No brand assets, salon address, phone number, hours, prices, service list, testimonials, gallery photos, or social links are present in the repository. Use clearly marked sample review content in centralized configuration, never present it as owner-confirmed fact, and document replacement steps.
- The verified WhatsApp business number is required before real outbound enquiries can be enabled. Do not fabricate one.
- GitHub Pages publishing access and the intended deployment branch must be available to enable a public deployment. Existing remote branches could not be inspected in this environment.
- The user-provided repository and temporary URL are the intended repository and client-review target.

## Acceptance criteria

- A production build succeeds locally.
- The application uses the correct Pages base path and remains navigable on direct hash URLs and refresh.
- Customer-facing sections are data-driven, responsive, keyboard/touch accessible, and free of fabricated booking states.
- The form validates input, supports service preselection, and only initiates WhatsApp with a configured verified number.
- GitHub Actions builds and deploys approved changes from the stable deployment branch.
- Documentation makes sample/pending facts, owner feedback, release history, and future backend steps clear.
