# Accessible Public Services Portal

An independent educational demonstration of accessible web publishing. The portal uses fictional community services to explore the Web Experience Toolkit (WET), the GCWeb theme and Canada.ca design patterns.

Phase 1 provides an English starter page, a local preview and the [project requirements](PROJECT_REQUIREMENTS.md). WET and GCWeb integration begins in Phase 2. The starter uses HTML and CSS. JavaScript enhancements, accessibility audits and the public deployment are planned for later phases.

## Run locally

Use Node.js and npm. Run these commands from the project folder in Windows PowerShell.

```powershell
npm.cmd ci
npm.cmd run dev
```

Open [the local preview](http://127.0.0.1:4173/). The preview serves `docs/` over HTTP on your own computer. Press `Ctrl+C` in the terminal to stop it. In Bash or Command Prompt, use `npm` in place of `npm.cmd`.

On the starter page, press `Tab` to reveal **Skip to main content**, then press `Enter` to activate it. Check that focus moves to the main region. Narrow the browser window to check that the disclaimer and heading stay readable without horizontal scrolling.

## How WET and Canada.ca fit together

WET provides reusable front-end behaviour, including a form validation plugin. GCWeb is the Canada.ca theme and reference implementation built on WET. The Canada.ca Design System documents how to apply patterns such as the breadcrumb trail and language toggle. In Phase 2, the portal will adapt the GCWeb generic content template with an original header, footer and navigation. [WET working examples](https://wet-boew.github.io/wet-boew/index-en.html) · [GCWeb implementation guide](https://wet-boew.github.io/GCWeb/docs/implementing-en.html) · [Canada.ca Specifications](https://design.canada.ca/specifications.html)

## Publishing

The planned GitHub Pages source is `main` → `/docs`. Website files live in `docs/` so the local preview and the deployment can serve the same content. Use relative links so URLs also work under `/accessible-public-services-portal/` on GitHub Pages. Deployment is scheduled for Phase 5. [GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
