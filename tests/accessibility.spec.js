const { AxeBuilder } = require('@axe-core/playwright');
const { expect, test } = require('@playwright/test');
const siteRoutes = require('./site-routes');

const wcagTags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa'];

async function scan(page, testInfo) {
  await page.waitForFunction(() => window.wb?.isReady);
  const results = await new AxeBuilder({ page }).withTags(wcagTags).analyze();
  const summarize = rules => rules.map(rule => ({
    id: rule.id,
    nodes: rule.nodes.map(node => ({ target: node.target, detail: node.failureSummary })),
  }));
  const violations = summarize(results.violations);
  await testInfo.attach('axe', {
    contentType: 'application/json',
    body: JSON.stringify({
      url: results.url,
      axeVersion: results.testEngine.version,
      passedRules: results.passes.length,
      violations,
      incomplete: summarize(results.incomplete),
    }, null, 2),
  });
  expect(violations).toEqual([]);
}

for (const path of siteRoutes) {
  test(`axe checks ${path}`, async ({ page }, testInfo) => {
    await page.goto(path);
    if (path === '/contact.html') {
      await expect(page.getByRole('button', { name: 'Check selections' })).toBeEnabled();
    }
    await scan(page, testInfo);
  });
}

test('axe checks the WET validation error', async ({ page }, testInfo) => {
  await page.goto('/contact.html');
  await page.getByRole('button', { name: 'Check selections' }).click();
  await expect(page.locator('#errors-contact-demo')).toBeFocused();
  await scan(page, testInfo);
});

test('axe checks the form confirmation', async ({ page }, testInfo) => {
  await page.goto('/contact.html');
  await page.getByRole('combobox', { name: 'Topic', exact: true }).selectOption('hours');
  await page.getByRole('button', { name: 'Check selections' }).click();
  await expect(page.getByRole('status')).toHaveText('Selections checked locally.');
  await scan(page, testInfo);
});
