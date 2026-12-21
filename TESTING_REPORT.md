# Testing report

## Phase 2 bilingual home pages

On December 21, 2026, `npm.cmd test` passed all **16 Playwright checks** on Windows using Playwright 1.66.1 and Chromium Headless Shell 161.0.8219.4. The desktop viewport was 1280 × 800 CSS pixels. The mobile viewport was 320 × 800 CSS pixels with touch and mobile viewport emulation enabled.

| Check | Observed result |
| --- | --- |
| English and French skip links | The first Tab revealed and focused the localized skip link. Enter changed the URL fragment to `#wb-cont` and moved focus to the main landmark. Both languages passed at both widths. |
| Language switch | Keyboard activation worked from English to French and back with scripts enabled and disabled. The destination heading and page `lang` changed, and the switch link had matching `lang` and `hreflang` attributes. |
| Navigation and reflow | All three navigation links were within the viewport. The breadcrumb showed the current page, and the featured-services link moved focus to the section. Neither page had horizontal overflow at either width. |
| Runtime and network | GCWeb, its stylesheet, WET, bundled jQuery and the matching English or French WET language file loaded from localhost. The browser recorded zero failed requests and zero page errors or third-party requests for these home-page loads. |

The first desktop screenshot showed the header brand and language link sitting inward from the content columns. GCWeb's container clearfix generated extra items inside the flex header. The revised two-column grid suppresses those pseudo-elements in the header and reserves a column for the language link. The 16 checks passed again after the change.

### Remaining coverage

The mobile environment was emulated. Firefox, WebKit, branded browser checks, screen reader testing, axe-core scans, and the site-wide link and accessibility review are pending. The recorded results cover the two home pages and the interactions above.
