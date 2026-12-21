# Accessible Public Services Portal

An independent educational demonstration of accessible web publishing. The portal uses fictional community services to explore the Web Experience Toolkit (WET), the GCWeb theme and Canada.ca design patterns.

The current demo has equivalent English and French home pages with working navigation, featured programs and a local preview. See the [project requirements](PROJECT_REQUIREMENTS.md) for the remaining pages and the [testing report](TESTING_REPORT.md) for verified behaviour.

## Run locally

Use Node.js and npm. Run these commands from the project folder in Windows PowerShell.

```powershell
npm.cmd ci
npm.cmd run dev
```

Open [the local preview](http://127.0.0.1:4173/). The preview serves `docs/` over HTTP on your own computer. Press `Ctrl+C` in the terminal to stop it. In Bash or Command Prompt, use `npm` in place of `npm.cmd`.

On either home page, press `Tab` to reveal the skip link and press `Enter` to move focus to the main region. From a fresh page load, press `Tab` twice to reach **Français** or **English**, then press `Enter` to switch. At a narrow viewport the main navigation wraps, so all links stay visible.

## How WET and Canada.ca fit together

WET provides reusable front-end behaviour, including focus handling and form validation. GCWeb is the Canada.ca theme and reference implementation built on WET. The Canada.ca Design System documents when and how to apply patterns such as the breadcrumb trail and language toggle. [WET working examples](https://wet-boew.github.io/wet-boew/index-en.html) · [GCWeb implementation guide](https://wet-boew.github.io/GCWeb/docs/implementing-en.html) · [Canada.ca Specifications](https://design.canada.ca/specifications.html)

## Walk through the bilingual template

1. Compare [`docs/index.html`](docs/index.html) and [`docs/fr/index.html`](docs/fr/index.html) with the [GCWeb generic content page](https://wet-boew.github.io/GCWeb/templates/content-page/content-en.html). The portal takes the skip-link structure, breadcrumb and responsive grid from the reference and uses its own header, footer, colours and labels.
2. Read the `<head>` in order. GCWeb's stylesheet loads before [`site.css`](docs/assets/site.css), so the portal can apply its own visual identity. The deferred scripts run in dependency order, starting with the bundled jQuery, followed by WET and then GCWeb. The exact versions and archive checksum are in the [vendor notes](docs/vendor/README.md).
3. Follow the skip link from `#wb-tphp` to `#wb-cont`. The `<main>` has `tabindex="-1"` so it can receive focus when the link is activated without adding a stop to the ordinary Tab sequence.
4. Compare the `lang` attribute and the translated page labels. `lang` on the switch link identifies the language of its label and `hreflang` identifies the destination language. WET uses the page language to choose its runtime language file. The nested French page uses `../` so scripts, styles and the English link resolve from the same site root. [Canada.ca language toggle](https://design.canada.ca/common-design-patterns/language-toggle.html)

## Run the browser tests

After installing npm dependencies, install Playwright's Chromium headless shell once and run the tests.

```powershell
npx.cmd playwright install chromium --only-shell
npm.cmd test
```

Playwright starts a separate preview on port 4174 and checks both pages at desktop and narrow mobile sizes. [Playwright browser documentation](https://playwright.dev/docs/browsers)

## Publishing

The planned GitHub Pages source is `main` → `/docs`. Website files live in `docs/` so the local preview and the deployment can serve the same content. Use relative links so URLs also work under `/accessible-public-services-portal/` on GitHub Pages. Deployment is scheduled for Phase 5. [GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
