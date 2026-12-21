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

## Phase 3 publishing, media and contact form

On December 21, 2026, the full suite passed **26 Playwright checks** in the same desktop and emulated mobile Chromium configurations. All seven new HTML routes also returned HTTP 200 on the running preview.

| Check | Observed result |
| --- | --- |
| Programs and news | The home page's workshop link reached its program heading. The table exposed its caption, two column headers and two row headers. The news listing was newest first. Both stories matched the listing dates and linked back through the breadcrumb. |
| Publications | Chromium chose the 640-pixel WebP on mobile and the 1,280-pixel WebP on desktop. The HTML checklist opened and the PDF downloaded with the expected filename. The tag tree, reading order, image alternative text and rendered page were inspected separately. [Multimedia report](MULTIMEDIA_OPTIMIZATION.md) |
| Invalid contact form | Tab moved through the labelled selections and button. Enter on an empty topic focused the WET summary. The summary link returned focus to the topic, and the inline error and `aria-invalid` were present. Correcting the topic cleared the error. |
| Valid contact form and privacy | The live status updated with the optional program empty and with it selected. The browser recorded zero requests after the test began interacting with the ready form, zero cookies, and identical web storage before and after. WET stores its own Basic HTML preference independently of the selections. |
| JavaScript disabled | The availability message was visible and the check button stayed disabled. Changing the selection and pressing Enter sent zero requests. |

GCWeb's decorative required-field asterisk entered the topic's accessible name. The form uses the theme's `required-no-asterisk` option and keeps the visible `(required)` label and native `required` attribute. WET rendered its summary on the first invalid attempt but left the required field's invalid state unset. The demo now adds `aria-invalid` for that attempt and clears it when the topic is corrected. The privacy test allows the expected `#topic` fragment from the error link and compares web storage contents before and after the form interaction.

Cross-browser, axe-core, and screen reader checks remain pending. The tagged PDF inspection covers the checks listed in the multimedia report. PDF/UA validation remains pending.
