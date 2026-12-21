# Accessible Public Services Portal

An independent educational demonstration of accessible web publishing. The portal uses fictional community services to explore the Web Experience Toolkit (WET), the GCWeb theme and Canada.ca design patterns.

The current demo has English and French home pages, program information, dated news articles, a workshop checklist in HTML and tagged PDF, and a local-only contact form. The interior pages are in English. See the [project requirements](PROJECT_REQUIREMENTS.md), [accessibility notes](ACCESSIBILITY.md) and [testing report](TESTING_REPORT.md) for scope and verified behaviour.

## Run locally

Use Node.js and npm. Run these commands from the project folder in Windows PowerShell.

```powershell
npm.cmd ci
npm.cmd run dev
```

Open [the local preview](http://127.0.0.1:4173/). The preview serves `docs/` over HTTP on your own computer. Press `Ctrl+C` in the terminal to stop it. In Bash or Command Prompt, use `npm` in place of `npm.cmd`.

On either home page, press `Tab` to reveal the skip link and press `Enter` to move focus to the main region. From a fresh load, press `Tab` until you reach **Français** or **English**, then press `Enter` to switch. WET may expose a Basic HTML link before the language switch. At a narrow viewport the main navigation wraps so the links stay visible.

## How WET and Canada.ca fit together

WET provides reusable front-end behaviour, including focus handling and form validation. GCWeb is the Canada.ca theme and reference implementation built on WET. The Canada.ca Design System documents when and how to apply patterns such as the breadcrumb trail and language toggle. [WET working examples](https://wet-boew.github.io/wet-boew/index-en.html) · [GCWeb implementation guide](https://wet-boew.github.io/GCWeb/docs/implementing-en.html) · [Canada.ca Specifications](https://design.canada.ca/specifications.html)

## Walk through the bilingual template

1. Compare [`docs/index.html`](docs/index.html) and [`docs/fr/index.html`](docs/fr/index.html) with the [GCWeb generic content page](https://wet-boew.github.io/GCWeb/templates/content-page/content-en.html). The portal takes the skip-link structure, breadcrumb and responsive grid from the reference and uses its own header, footer, colours and labels.
2. Read the `<head>` in order. GCWeb's stylesheet loads before [`site.css`](docs/assets/site.css), so the portal can apply its own visual identity. The deferred scripts run in dependency order, starting with the bundled jQuery, followed by WET and then GCWeb. The exact versions and archive checksum are in the [vendor notes](docs/vendor/README.md).
3. Follow the skip link from `#wb-tphp` to `#wb-cont`. The `<main>` has `tabindex="-1"` so it can receive focus when the link is activated without adding a stop to the ordinary Tab sequence.
4. Compare the `lang` attribute and the translated page labels. `lang` on the switch link identifies the language of its label and `hreflang` identifies the destination language. WET uses the page language to choose its runtime language file. The nested French page uses `../` so scripts, styles and the English link resolve from the same site root. [Canada.ca language toggle](https://design.canada.ca/common-design-patterns/language-toggle.html)

## Run the browser tests

After installing npm dependencies, download the Playwright browser builds and run the matrix.

```powershell
npx.cmd playwright install --only-shell chromium firefox webkit
npm.cmd test
```

Playwright starts a separate preview on port 4174. It runs the functional tests, axe scans and internal link checks on Chromium, Firefox and WebKit at 1,280 and 320 CSS pixels. Firefox uses a narrow desktop viewport. Chromium and WebKit include mobile and touch emulation at 320 pixels. Run `npm.cmd test -- --project=webkit-narrow` for one configuration, or `npm.cmd test -- tests/accessibility.spec.js` for the axe scans. [Playwright browsers](https://playwright.dev/docs/browsers) · [Playwright accessibility testing](https://playwright.dev/docs/accessibility-testing)

## Explore Phase 3

- **Publish content.** Follow the [content publishing guide](CONTENT_PUBLISHING_GUIDE.md) to update the program sections and publish a dated article with its listing entry. The HTML files live directly in `docs/`.
- **Optimize media.** The [multimedia report](MULTIMEDIA_OPTIMIZATION.md) shows the resizes and encoders, measured bytes and tagged PDF verification. Edit `docs/workshop-guide.html` to update the guide, then export the PDF from the same HTML with the local preview running.
- **Try WET validation.** Open the [contact demo](http://127.0.0.1:4173/contact.html) and press **Check selections** with the topic empty. WET focuses the summary and links back to the field. Choose a topic and check again with the program left blank. The status confirms local validation. The form uses fixed choices, prevents browser submission and keeps the selections out of storage. [WET form validation example](https://wet-boew.github.io/wet-boew/demos/formvalid/formvalid-en.html)

## Publishing

The planned GitHub Pages source is `main` → `/docs`. Website files live in `docs/` so the local preview and the deployment can serve the same content. Use relative links so URLs also work under `/accessible-public-services-portal/` on GitHub Pages. Deployment is scheduled for Phase 5. [GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
