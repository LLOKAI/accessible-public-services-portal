# Accessible Public Services Portal

An independent portfolio website for fictional community services. It demonstrates bilingual web publishing, accessible navigation, form validation and multimedia delivery using the Web Experience Toolkit (WET) and the GCWeb theme.

[Live demo](https://llokai.github.io/accessible-public-services-portal/) · [Accessibility notes](ACCESSIBILITY.md) · [Testing report](TESTING_REPORT.md)

## What you can explore

- English and French home pages with keyboard-accessible skip and language links.
- Program information and dated news articles, with a repeatable [publishing workflow](CONTENT_PUBLISHING_GUIDE.md).
- A workshop checklist in HTML and tagged PDF, plus [measured image and PDF optimizations](MULTIMEDIA_OPTIMIZATION.md).
- A WET-validated contact demo that checks fixed selections in the browser.
- Bilingual analytics settings and an [opt-in GA4 integration](ANALYTICS.md). Visitors choose whether to allow analytics, which starts off for each browser.

## Run locally

Install Node.js and npm, then run these commands from the project folder in Windows PowerShell.

```powershell
npm.cmd ci
npm.cmd run dev
```

Open [the local preview](http://127.0.0.1:4173/). In Bash or Command Prompt, use `npm` in place of `npm.cmd`.

## Run the tests

```powershell
npx.cmd playwright install --only-shell chromium firefox webkit
npm.cmd test
```

Playwright starts a separate preview on port 4174. The suite uses Chromium, Firefox and WebKit at desktop and narrow widths to check navigation, content, media, form behaviour, analytics consent and internal links. It also runs axe-core accessibility scans. For one configuration, run `npm.cmd test -- --project=webkit-narrow`. [Playwright browser setup](https://playwright.dev/docs/browsers)

## Structure and publishing

| Path | Contents |
| --- | --- |
| `docs/` | Static HTML, styles, browser scripts, images and PDF. GitHub Pages serves this folder from `main`. |
| `docs/vendor/` | [Pinned GCWeb and WET runtime](docs/vendor/README.md), with upstream license notices. |
| `tests/` | Playwright functional tests, link checks and axe scans. |
| `scripts/` | Workshop PDF export from the same HTML used on the site. |

GCWeb provides the theme and layout on top of WET's front-end behaviours. The portal adapts patterns from the Canada.ca Design System and uses its own branding. For design decisions and acceptance checks, see the [project requirements](PROJECT_REQUIREMENTS.md). [GCWeb implementation guide](https://wet-boew.github.io/GCWeb/docs/implementing-en.html) · [Canada.ca Specifications](https://design.canada.ca/specifications.html)
