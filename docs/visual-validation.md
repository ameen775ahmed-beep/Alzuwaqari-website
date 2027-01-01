# Visual validation

- Source comparison: PDF page 9 (homepage) and the matching Adobe XD artboard.
- Captures: artifacts/homepage-desktop.jpg (1280 px viewport) and artifacts/homepage-mobile.jpg (390 px viewport).
- Automated route checks: 16 HTML routes at 1280 px and 390 px (32 checks).
- Results: HTTP 200 on all routes; zero horizontal overflow; zero broken image elements; zero external image sources; Cairo font check passed; zero page JavaScript errors.
- Interaction checks: mobile navigation opens and updates aria-expanded; six homepage service cards point to their corresponding local pages; service directory has ten linked service cards.
- Image source exception: flight booking background 1798515597395.jpg is missing from the tracked repository. It is documented in xd-asset-map.md and was not replaced.
- No production deployment or merge to main was made.
