# Content publishing guide

Edit the HTML in `docs/` and preview it over HTTP with `npm.cmd run dev`. Use the page in context at [the local preview](http://127.0.0.1:4173/). Write headings that describe the reader's task, put important information first, and make link text describe the destination. Keep the educational disclaimer near the page heading. [Canada.ca Content Style Guide](https://design.canada.ca/style-guide/)

## Update a program

1. Edit the program section in `docs/programs.html`. Keep its heading ID stable so home-page links and bookmarks still work.
2. Update the summary on both home pages and review the French copy for equivalent meaning. English destinations on the French home page are labelled as such.
3. Update the comparison table only for information that belongs in parallel rows. Keep its caption, column headers and row headers. Check at a narrow width and read the rows in source order.

## Publish news

1. Copy an existing article in `docs/news/` to a descriptive, hyphenated filename. Change the browser title, metadata description, `<h1>` and final breadcrumb to match the new article. Keep the parent breadcrumb linked to the news listing.
2. Set `<time datetime="YYYY-MM-DD">` to the publication date with a readable date label. Use the same title and date in the listing and article. Add the listing entry in descending publication order.
3. Open the listing, follow the article link and check that the parent breadcrumb returns to the listing. Review the page from its title through each heading and verify links, visible focus and the mobile layout. Commit the article and its listing entry together.

## Maintain the page shell

Use the header, navigation, breadcrumbs and footer on `docs/programs.html` as the English page pattern. Set `aria-current="page"` only for the matching primary navigation item and for the last breadcrumb. For a nested page, make its stylesheet, script and navigation paths relative to its folder. Add a language switch when an equivalent translated page is available. [Canada.ca breadcrumb trail](https://design.canada.ca/common-design-patterns/breadcrumb-trail.html) · [Canada.ca language toggle](https://design.canada.ca/common-design-patterns/language-toggle.html)

## Update the workshop checklist

Edit the [HTML checklist](docs/workshop-guide.html) first. With the preview running, rerun `node scripts/export-workshop-guide.js` to update the downloadable PDF from that same HTML. Inspect the print layout and PDF tags before committing both versions together. Record any changed file sizes or document checks in the [multimedia report](MULTIMEDIA_OPTIMIZATION.md).

## Publish to GitHub Pages

The repository uses **Deploy from a branch** in GitHub Pages settings, with `main` and `/docs` selected. Commit the source changes, run `npm.cmd test`, and push to `main`. After the Pages build finishes, open the changed URL from the [live portal](https://llokai.github.io/accessible-public-services-portal/) and recheck its assets, links and keyboard flow. Paths in the HTML are relative to each page so assets resolve under the repository subpath. [GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
