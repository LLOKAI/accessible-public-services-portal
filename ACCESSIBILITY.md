# Accessibility notes

The portal targets WCAG 2.2 Level AA as an independent demonstration. The [testing report](TESTING_REPORT.md) records the tested pages, environments and limits of the current evidence. See the [project requirements](PROJECT_REQUIREMENTS.md) for how the target relates to federal web accessibility guidance. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

## Design decisions

| Area | Implementation |
| --- | --- |
| Navigation and focus | The WET skip link is the first keyboard stop. It targets a focusable `<main>`, and the skip and language links use `tabindex="0"` to keep their natural position in the Tab sequence across the tested engines. Navigation uses visible focus outlines and wraps on narrow screens. Decorative breadcrumb separators are drawn with CSS borders. |
| Language and structure | HTML declares the document language. The equivalent home pages link to each other with `lang` and `hreflang`, and English destinations on the French home page are labelled. Pages use one main heading, labelled navigation landmarks and a breadcrumb. The program table uses a caption and scoped row and column headers. |
| Contact form | Native selects have explicit labels. WET puts an inline error next to the required topic and focuses a linked summary. JavaScript marks the first invalid attempt in the field's accessibility state and updates a status region after valid checks. The error panel keeps a text heading and visual border. The fixed selections stay local. |
| Media | The publications image has descriptive alternative text and responsive sources. The workshop checklist is available as HTML and tagged PDF. The [multimedia report](MULTIMEDIA_OPTIMIZATION.md) documents the document structure, figure alternative text and rendered page checks. |
| Analytics choice | Each page links to analytics settings in its language. On a configured site, a native button controls consent and a status region reports the current choice. Analytics are optional and the rest of the page remains available while the choice is off. [Analytics configuration](ANALYTICS.md) |

## Repeat the manual checks

1. Start the preview and open the home page. Press `Tab`, then `Enter` on the skip link. Confirm focus moves into main content. Continue forward and backward with `Tab` and `Shift+Tab` and check that the indicator is easy to see. From a fresh load, continue to the language link and check the destination heading.
2. Use the contact form from the keyboard. Check it with no topic, follow the error link, select a valid topic and check again. Look for both the inline error and the success status. In a screen reader, listen for the labels, required state, error summary and confirmation.
3. Increase browser zoom to 200% and inspect a narrow layout. Check for clipped content, overlapping controls and hidden focus. Inspect the program table and confirm the row and column headings still make each value understandable.
4. Review axe findings alongside the equivalent page in a browser. Compare text and background colours when the tool marks a contrast check incomplete. Review whether link labels and image alternatives describe their purpose in context. [W3C preliminary accessibility checks](https://www.w3.org/WAI/test-evaluate/preliminary/)
