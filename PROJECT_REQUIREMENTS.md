# Project requirements

Build a small static portfolio site that demonstrates accessible web publishing using WET, GCWeb and Canada.ca design guidance. Use fictional community services, original branding and a visible educational disclaimer on every page. The project is scoped to about seven and a half hours of hands-on work, including time for testing and fixes. This document defines acceptance checks. Actual outcomes belong in `TESTING_REPORT.md`.

## Standards and publishing decisions

- Use **WCAG 2.2 Level AA** as the project target. The March 2026 federal CIO direction rescinded the former Standard on Web Accessibility and maintained the existing federal WCAG 2.0 minimum during the transition. The amended Accessible Canada Regulations phase in accessibility requirements for covered new and updated federal web pages in December 2027 and for covered digital documents in December 2028. The Canadian ICT standard referenced by the new framework draws on WCAG 2.1 for web content and has separate provisions for documents. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [Federal CIO direction](https://www.canada.ca/en/government/system/digital-government/policies-standards/policy-service-digital-announcements/direction-information-communication-technologies-accessibility-towards-regulatory-implementation.html) · [Regulatory guidance](https://www.canada.ca/en/employment-social-development/programs/accessible-canada-regulations-guidance/digital-technologies-phase-1.html) · [Canadian ICT accessibility standard](https://accessible.canada.ca/standards-and-technical-guides/standards-and-technical-guides-database/can-asc-en-301-5492024-accessibility-requirements-ict-products-and-services-en-301-5492021-idt?mode=full-html)
- Adapt the GCWeb generic content template and selected Canada.ca patterns. Use the portal name, its own colours and local navigation in the header and footer. Keep federal symbols and institutional branding out of the demo. [Canada.ca guidance on independent use of WET](https://design.canada.ca/specifications/usage-canadaca-design.html) · [Generic content template](https://wet-boew.github.io/GCWeb/templates/content-page/content-en.html)
- Use HTML5, CSS and vanilla JavaScript for project code. In Phase 2, select a stable compiled `themes-dist-<version>-gcweb.zip`, take the matching `GCWeb/` and `wet-boew/` directories from that release, and record the version and source. Node and npm support local preview and testing. GitHub Pages will serve the static files from `docs/`. [GCWeb implementation guide](https://wet-boew.github.io/GCWeb/docs/implementing-en.html)

## Pages and acceptance checks

| Page | Acceptance checks |
| --- | --- |
| Home (`docs/index.html`) | Semantic heading and landmarks, visible educational disclaimer, working skip link, responsive navigation, a labelled location trail, and links to two featured programs. |
| French home (`docs/fr/index.html`) | French content and `lang="fr"`. Reciprocal links connect the two equivalent home pages, with `lang` and `hreflang` on the switch links. Links onward to English-only content identify the destination language. |
| Programs and services | Two fictional programs with plain-language headings and descriptive links. A data table uses a caption and correctly scoped headers. Service summaries follow a reusable markup pattern. |
| Publications and multimedia | One informative responsive image with suitable alt text, one tagged PDF and an equivalent HTML version. Record dimensions, formats and actual byte counts before and after optimization. Inspect PDF structure, reading order, heading tags, and figure alt text after optimization. |
| Contact demo | Associated labels, required and optional fixed choices, keyboard access, visible focus and an error summary with linked field errors from WET validation. Verify error and success flows, including with JavaScript disabled, keep responses out of URLs, storage and network requests. |
| News listing and two articles | Descriptive article titles, human-readable dates in `<time datetime="…">`, links to individual articles and a repeatable publishing checklist. |
| English and French analytics settings | Clear off-by-default status and translated consent controls for a configured stream. A visitor can change the choice and continue to use the portal with analytics off. |

Apply the [Canada.ca Content Style Guide](https://design.canada.ca/style-guide/) to English copy and use the [breadcrumb trail](https://design.canada.ca/common-design-patterns/breadcrumb-trail.html) and [language toggle](https://design.canada.ca/common-design-patterns/language-toggle.html) patterns where they fit the independent site.

## Phases and evidence

| Phase | Work | Evidence to retain |
| --- | --- | --- |
| 1. Research and setup | Establish Git history, record standards decisions, and serve the semantic starter page over HTTP. | Initial commits and a successful response from the preview server. |
| 2. Template and navigation | Integrate WET and GCWeb, adapt the page shell and connect the English and French homes. | The pinned distribution, template changes, and skip-link, language switch, and narrow-layout checks. |
| 3. Content, media and form | Publish the remaining pages, optimize and inspect the media, and build the WET contact demo. | Media measurements, the PDF review, and validation and no-transmission checks. |
| 4. Accessibility and compatibility | Run Playwright against Chromium, Firefox and WebKit at desktop and mobile sizes. Use axe-core for automated scans. Check internal links and assets, then test keyboard access, reflow, contrast, and screen reader output where possible. Check installed Chrome, Edge and Firefox where available. | Actual results, browser and assistive technology versions, issues, fixes, retests and unverified checks. |
| 5. Analytics and release | Integrate opt-in GA4 with a configured measurement ID and disable enhanced measurement. Allow a page view and PDF download with fixed, non-sensitive event data. Check that analytics requests occur only after opt-in. Deploy and smoke-test GitHub Pages. | Network inspection results, a live URL, a résumé summary, screening examples tied to completed work, and interview practice questions. |

Record accessibility decisions in `ACCESSIBILITY.md`, test outcomes in `TESTING_REPORT.md`, the editing workflow in `CONTENT_PUBLISHING_GUIDE.md`, and media measurements and PDF review in `MULTIMEDIA_OPTIMIZATION.md` as the work is carried out. Report the results of automated and manual checks within their tested scope. Any broader conformance claim requires evidence for the applicable criteria across the site.
