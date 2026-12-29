# Eon Salon image asset inventory

## Brand assets

| Asset | Intended use | Notes |
| --- | --- | --- |
| `src/data/UNISEX_font_black_WoBg_web.png` | Header and visiting-card homepage | Optimized transparent copy of the supplied salon logo |
| `src/data/UNISEX_font_black_web.png` | Footer / light logo panel | Optimized supplied logo variant |
| `public/favicon.png` | Browser tab and touch icon | Derived from the supplied logo |
| Monotype Corsiva, with Felipa fallback | Wordmark and visiting-card display name | System font is not redistributed; Felipa is the web fallback |

## Service-category photos

The supplied category photos are displayed in the Services discovery grid and each category’s service-detail page. Images are imported through `src/data/categoryImages.ts` and mapped to the corresponding typed `CategoryId` in `src/data/business.ts`.

| Catalogue category | Source file |
| --- | --- |
| Face Threading | `src/data/FaceThreading.avif` |
| Face Waxing | `src/data/FaceWaxing.jpg` |
| Chocolate Waxing | `src/data/ChocolateWaxing.png` |
| Rica Waxing | `src/data/RicaWaxing.jpg` |
| Polishing | `src/data/Polishing.jpg` |
| Massage | `src/data/Massage.jpg` |
| Manicure | `src/data/Manicure.jpg` |
| Pedicure | `src/data/Pedicure.jpg` |
| Bleach / D-Tan | `src/data/Bleach.jpg` |
| Cleanup | `src/data/Cleanup.jpg` |
| Facial & Advance Facial | `src/data/AdvancedFacial.jpg` |
| Hydra Facial | `src/data/HydraFacial.jpg` |
| Hair Services | `src/data/HairServices.jpg` |
| Hair Color | `src/data/HairColour.jpg` |
| Makeup | `src/data/Makeup.jpg` |
| Man’s Services | `src/data/MensServices.jpg` |

The existing filenames are retained; the typed map keeps naming differences (for example, `HairColour.jpg` versus the catalogue’s `hair-color` ID) out of page components. Images use fixed aspect-ratio crops, `object-fit: cover`, responsive grids, and lazy loading below the first row. Verify owner approval/licensing and the intended category pairing before publication.
