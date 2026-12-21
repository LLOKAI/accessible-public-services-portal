const { expect, test } = require('@playwright/test');

const testMeasurementId = 'G-TEST123456';
const consentKey = 'accessible-public-services-portal:analytics-consent';

async function useSimulatedTag(page, baseURL, measurementId = testMeasurementId) {
  const baseOrigin = new URL(baseURL).origin;
  const externalRequests = [];
  await page.route('**/*', async route => {
    const url = new URL(route.request().url());
    if (url.origin === baseOrigin) {
      return route.fallback();
    }
    externalRequests.push(url.href);
    if (url.origin === 'https://www.googletagmanager.com' && url.pathname === '/gtag/js') {
      return route.fulfill({ contentType: 'application/javascript', body: '/* simulated Google tag */' });
    }
    return route.abort();
  });
  await page.route('**/assets/analytics-config.js', route => route.fulfill({
    contentType: 'application/javascript',
    body: `export const measurementId = ${JSON.stringify(measurementId)};`,
  }));
  return externalRequests;
}

function queuedCommands(page) {
  return page.evaluate(() => (window.dataLayer || []).map(command => Array.from(command)));
}

test('an unconfigured deployment keeps analytics off', async ({ page, baseURL }) => {
  const externalRequests = await useSimulatedTag(page, baseURL, '');
  await page.goto('/privacy.html');
  await expect(page.getByRole('status')).toHaveText('Analytics are off.');
  await expect(page.getByRole('button', { name: 'Allow analytics' })).toHaveCount(0);
  expect(await queuedCommands(page)).toEqual([]);
  expect(externalRequests).toEqual([]);
});

test('opt-in gates the Google tag and queues only the selected measurements', async ({ page, baseURL, context }) => {
  const externalRequests = await useSimulatedTag(page, baseURL);
  await page.goto('/privacy.html?example=omit-me#wb-cont');
  const allowButton = page.getByRole('button', { name: 'Allow analytics' });
  await expect(allowButton).toBeVisible();
  expect(externalRequests).toEqual([]);
  expect(await queuedCommands(page)).toEqual([]);

  await allowButton.press('Enter');
  await expect(page.getByRole('status')).toHaveText('Analytics are allowed in this browser.');
  await expect.poll(() => externalRequests.length).toBe(1);
  expect(externalRequests[0]).toBe(`https://www.googletagmanager.com/gtag/js?id=${testMeasurementId}`);
  const commands = await queuedCommands(page);
  expect(commands[0]).toEqual(['consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  }]);
  expect(commands[1]).toEqual(['consent', 'update', { analytics_storage: 'granted' }]);
  expect(commands.find(command => command[0] === 'set')[1]).toMatchObject({
    page_location: new URL('/privacy.html', baseURL).href,
    page_referrer: '',
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  expect(commands.filter(command => command[0] === 'event')).toEqual([
    ['event', 'page_view', { send_to: testMeasurementId, page_location: new URL('/privacy.html', baseURL).href }],
  ]);

  await page.goto('/publications.html?example=omit-me#workshop-checklist');
  const download = page.waitForEvent('download');
  await page.getByRole('link', { name: /Download the workshop checklist/ }).click();
  await download;
  expect((await queuedCommands(page)).filter(command => command[0] === 'event')).toEqual([
    ['event', 'page_view', { send_to: testMeasurementId, page_location: new URL('/publications.html', baseURL).href }],
    ['event', 'workshop_checklist_download', { send_to: testMeasurementId }],
  ]);

  await page.goto('/privacy.html');
  await context.addCookies([
    { url: baseURL, name: 'apsp_ga', value: 'sample' },
    { url: baseURL, name: 'other_site_ga', value: 'sample' },
  ]);
  const withdraw = page.getByRole('button', { name: 'Turn off analytics' });
  await withdraw.press('Enter');
  await expect(page.getByRole('status')).toHaveText('Analytics are off.');
  expect(await page.evaluate(id => window[`ga-disable-${id}`], testMeasurementId)).toBe(true);
  expect(await page.evaluate(key => localStorage.getItem(key), consentKey)).toBeNull();
  expect((await context.cookies()).map(cookie => cookie.name)).toEqual(['other_site_ga']);

  externalRequests.length = 0;
  await page.goto('/publications.html');
  const optedOutDownload = page.waitForEvent('download');
  await page.getByRole('link', { name: /Download the workshop checklist/ }).click();
  await optedOutDownload;
  expect(await queuedCommands(page)).toEqual([]);
  expect(externalRequests).toEqual([]);
});

test('French and English settings share the browser choice', async ({ page, baseURL }) => {
  const externalRequests = await useSimulatedTag(page, baseURL);
  await page.goto('/fr/confidentialite.html');
  const allow = page.getByRole('button', { name: 'Autoriser l’analyse d’audience' });
  await expect(allow).toBeVisible();
  expect(externalRequests).toEqual([]);
  await allow.press('Enter');
  await expect(page.getByRole('status')).toHaveText('L’analyse d’audience est autorisée dans ce navigateur.');
  await page.getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL('/privacy.html');
  await expect(page.getByRole('button', { name: 'Turn off analytics' })).toBeVisible();
});
