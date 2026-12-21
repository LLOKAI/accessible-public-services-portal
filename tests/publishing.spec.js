const { expect, test } = require('@playwright/test');

test('featured programs link to their descriptions and comparison table', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Digital skills workshops' }).click();

  await expect(page).toHaveURL('/programs.html#digital-skills');
  await expect(page.getByRole('heading', { name: 'Digital skills workshops' })).toBeVisible();
  const table = page.getByRole('table', { name: 'What to bring to each program' });
  await expect(table.getByRole('columnheader')).toHaveCount(2);
  await expect(table.getByRole('rowheader')).toHaveCount(2);
});

test('news metadata and article pages agree', async ({ page }) => {
  await page.goto('/news/');
  const articles = await page.locator('.portal-news > li').evaluateAll(entries => entries.map(entry => ({
    title: entry.querySelector('h2 a').textContent.trim(),
    date: entry.querySelector('time').dateTime,
  })));
  expect(articles.length).toBeGreaterThanOrEqual(2);
  const dates = articles.map(article => article.date);
  expect(dates).toEqual([...dates].sort().reverse());

  for (const { title, date } of articles) {
    await page.getByRole('link', { name: title }).click();
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(page.locator('article time')).toHaveAttribute('datetime', date);
    const breadcrumb = page.getByRole('navigation', { name: 'Breadcrumb' });
    expect(await breadcrumb.ariaSnapshot()).not.toMatch(/[\uE000-\uF8FF]/u);
    await breadcrumb.getByRole('link', { name: 'News' }).click();
    await expect(page).toHaveURL('/news/');
  }
});

test('publications serves a responsive image, HTML guide and PDF download', async ({ page }) => {
  await page.goto('/publications.html');
  const photo = page.getByRole('img', { name: 'An open laptop, books and a phone on a desk.' });
  const expectedWidth = page.viewportSize().width > 768 ? 1280 : 640;
  await expect.poll(() => photo.evaluate(async image => {
    await image.decode();
    return new URL(image.currentSrc).pathname;
  })).toBe(`/assets/images/workshop-${expectedWidth}.webp`);

  const downloadEvent = page.waitForEvent('download');
  await page.getByRole('link', { name: 'Download the workshop checklist (PDF)' }).click();
  const download = await downloadEvent;
  expect(download.suggestedFilename()).toBe('digital-skills-workshop-checklist.pdf');
  expect(await download.failure()).toBeNull();

  await page.getByRole('link', { name: 'Read the workshop checklist online' }).click();
  await expect(page).toHaveURL('/workshop-guide.html');
  await expect(page.getByRole('heading', { name: 'Digital skills workshop checklist', level: 1 })).toBeVisible();
});
