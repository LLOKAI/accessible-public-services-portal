const { expect, test } = require('@playwright/test');
const siteRoutes = require('./site-routes');

test('published pages fit their viewport and internal links resolve', async ({ page, request, baseURL }, testInfo) => {
  const origin = new URL(baseURL).origin;
  const idsByPath = new Map();
  const localLinks = new Map();

  for (const path of siteRoutes) {
    const response = await page.goto(path);
    expect(response.status(), path).toBe(200);
    await page.waitForFunction(() => window.wb?.isReady);
    const { ids, links, overflows } = await page.evaluate(() => ({
      ids: [...document.querySelectorAll('[id]')].map(element => element.id),
      links: [...document.querySelectorAll('a[href]')].map(anchor => anchor.href),
      overflows: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    }));
    expect(overflows, `${path} fits its viewport`).toBe(false);
    idsByPath.set(path, new Set(ids));
    for (const href of links) {
      const target = new URL(href);
      if (target.origin === origin) {
        localLinks.set(href, path);
      }
    }
  }

  const checkedPaths = new Set(siteRoutes);
  for (const [href, from] of localLinks) {
    const target = new URL(href);
    const requestPath = target.pathname + target.search;
    if (!checkedPaths.has(requestPath)) {
      const response = await request.get(requestPath);
      expect(response.ok(), `${from} links to ${requestPath}`).toBe(true);
      checkedPaths.add(requestPath);
    }
    if (target.hash) {
      const id = decodeURIComponent(target.hash.slice(1));
      expect(idsByPath.get(target.pathname)?.has(id), `${from} links to ${requestPath}#${id}`).toBe(true);
    }
  }

  await testInfo.attach('internal links', {
    contentType: 'application/json',
    body: JSON.stringify({ pages: idsByPath.size, destinations: localLinks.size, paths: checkedPaths.size }),
  });
});
