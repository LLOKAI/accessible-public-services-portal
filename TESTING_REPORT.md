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

## Phase 4 cross-browser and accessibility review

On December 21, 2026, Playwright 1.66.1 passed **150 tests** in 28 seconds on Windows. The desktop configuration used 1,280 × 800 CSS pixels. The narrow configuration used 320 × 800 CSS pixels. Chromium and WebKit used mobile and touch emulation at that width. Firefox used a narrow desktop viewport.

| Playwright engine | Installed build | Desktop | Narrow |
| --- | --- | ---: | ---: |
| Chromium Headless Shell | 161.0.8219.4 | 25 passed | 25 passed |
| Firefox | 162.0.1 | 25 passed | 25 passed |
| WebKit | 27.2 | 25 passed | 25 passed |

### Automated findings

- The suite checked the bilingual keyboard flows, local WET assets, publishing, responsive images, PDF download and contact validation. The internal link crawl verified nine HTML pages and 32 distinct same-origin destinations, including fragments, across 19 request paths in each configuration. All nine pages fit the tested viewport widths. External links were outside the automated crawl.
- axe-core 4.14.1 reported **zero violations in 66 scans**. Each configuration scanned nine pages plus the invalid and successful contact form states against the implemented WCAG 2.0–2.2 A and AA rules. Each scan attaches its results and incomplete items to the test run.
- Four desktop scans requested a contrast review for the English and French home-page cards in Chromium and Firefox. axe could not establish the background colour for those nodes. After scrolling each card into view, its text sampling point resolved inside the card. The measured foreground/background pairs were dark teal `#184d48` on white at **9.57:1** and dark ink `#183231` on white at **13.64:1**. Both exceed the 4.5:1 AA minimum for normal text. [WCAG minimum contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

### Manual Chrome checks

On installed Chrome **145.0.7632.162**, Tab exposed the first skip link and its visible outline. Enter moved focus to the main region and the next Tab reached the first program link. The language link opened the French home page with its translated heading and an English language link. On the contact page, keyboard activation focused the error summary. Following its link returned focus to Topic, and correcting the selection and checking again displayed the local confirmation.

### Issues and fixes

| Observation | Resolution and retest |
| --- | --- |
| The baseline passed 140 of 150 checks. Windows WebKit skipped plain links during Tab navigation in an isolated HTML fixture. Firefox exposed the WET Basic HTML link before the language toggle. | Added `tabindex="0"` to the portal skip and language links. The keyboard test checks for WET's Basic HTML stop when it appears and then continues to the language link. All 48 home-page checks passed after the change. |
| Chrome's accessibility tree exposed decorative icon-font glyphs in the breadcrumb and the focused WET error panel. | Used a CSS border chevron for breadcrumbs and suppressed the error panel's decorative glyph while retaining the coloured border and text. Chromium snapshots showed the readable breadcrumb and error heading. The full matrix passed with regression assertions for both. |

### Remaining coverage

Manual checks in installed Edge and Firefox, browser zoom checks, and screen reader output remain unverified after desktop Computer Use was stopped. The tested WebKit was the Playwright build on Windows. Safari on macOS or iOS and physical mobile devices remain unverified. PDF/UA validation and screen reader reading of the PDF remain pending. Automated scans and the recorded manual checks provide scoped evidence for the WCAG 2.2 AA target.

## Release and production verification

On December 21, 2026, the final local run passed **180 tests**, 30 in each of the same six engine and viewport configurations. axe-core 4.14.1 reported **zero violations across 78 scans**. The four home-page contrast reviews persisted and are covered by the measured ratios above. Every configuration resolved 38 distinct internal destinations across 23 request paths and checked reflow on all 11 HTML pages.

### Analytics verification

All 18 consent tests passed across the six configurations. They used a simulated Google tag and intercepted external requests. They exercised the unconfigured state, absence of requests before consent, shared English and French choices, the two allowlisted events, removal of query and fragment data, and withdrawal. They verified that withdrawal cleared the test portal cookie and preserved an unrelated cookie. The first run found that GCWeb buttons could request an external Google font when the consent controls appeared. The buttons now inherit the portal's system font, and the retest observed zero external requests before opt-in.

The public site has an empty Measurement ID and no live data collection. Receiving and inspecting real GA4 events requires a dedicated stream. [Analytics configuration and verification steps](ANALYTICS.md)

### Live HTTPS verification

GitHub Pages finished publishing from `main` → `/docs` with HTTPS enforcement enabled. A Chromium smoke test against the repository subpath loaded all 11 pages and resolved all 38 same-origin destinations. It verified the document languages, the English-to-French switch, keyboard skip focus, the contact error and local confirmation, and the PDF signature and 105,221-byte response. The live analytics page showed **Analytics are off**. The run recorded zero external requests, page errors or HTTP resource errors. [Live portal](https://llokai.github.io/accessible-public-services-portal/)

## Live GA4 connection

On December 23, 2026, the public configuration was updated to stream `G-Q6SKBR5WWY` and verified on GitHub Pages. This supersedes the unconfigured deployment status recorded on December 21. Analytics remains off for each browser until its visitor opts in.

The focused regression run, `npm.cmd test -- tests/analytics.spec.js`, passed **18 tests in 8.8 seconds**, across the existing six engine and viewport configurations. These tests used an intercepted Google loader. The full 180-test suite and axe scans were not repeated for the configuration and documentation change; their results above remain dated to the earlier release.

A separate isolated Chromium session used the live HTTPS site and real Google endpoints. It visited analytics settings and publications with test query strings and fragments, opted in, activated the PDF link, withdrew consent, and repeated the publications visit and link activation.

| Check | Observed result |
| --- | --- |
| Before consent | Zero Google requests during the initial two-second observation. |
| Tag and destination | The loader for `G-Q6SKBR5WWY` returned HTTP 200. The collection requests used that same stream ID. |
| Event delivery | Three `page_view` events and one `workshop_checklist_download` event received HTTP 204 from Google's collection endpoint. No other event names appeared in this isolated test. A download event measures link activation, not successful reading of the PDF. |
| URL minimization | Observed event locations contained only the origin and path; test query strings and fragments were absent. The referrer field was empty. |
| Withdrawal | The disable flag became true, and `apsp_ga` and `apsp_ga_Q6SKBR5WWY` were removed. Repeating navigation and the PDF interaction produced zero additional Google requests during the following 2.5-second observation. |
| Installed Chrome | The live settings displayed off, allowed after opt-in, and off after withdrawal. The allowed choice persisted while visiting publications and returning. The PDF link was activated during the allowed state. This visit was additional to the isolated session's event counts. |
| GA4 reporting | Realtime initially showed no data. After the installed Chrome visit, the matching property's overview displayed one active user, three `page_view` events, one `workshop_checklist_download`, one `first_visit`, one `session_start` and two `user_engagement` events. These are the observed report totals for that period and are not an exact reconciliation of the isolated test's counts. Both application event names were visible. |

The stream's account-side Enhanced measurement, advertising, retention and redaction settings were not independently audited. Network observations cover the interactions and time windows above. Realtime receipt is verified; standard reports and long-term reporting were not checked. Google generated its own measurement events in addition to the two application event names. [Google collection verification](https://support.google.com/analytics/answer/10201247) · [Analytics guide](ANALYTICS.md)
