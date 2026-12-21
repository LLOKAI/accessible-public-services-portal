const { expect, test } = require('@playwright/test');

const homePages = [
  {
    path: '/',
    language: 'en',
    skipLink: 'Skip to main content',
    navigation: 'Main navigation',
    navigationLink: 'Programs and services',
    destination: '/programs.html',
    breadcrumb: 'Breadcrumb',
  },
  {
    path: '/fr/',
    language: 'fr',
    skipLink: 'Passer au contenu principal',
    navigation: 'Navigation principale',
    navigationLink: 'Services en vedette',
    destination: '/fr/#services-en-vedette',
    focusTarget: '#services-en-vedette',
    breadcrumb: 'Fil d’Ariane',
  },
];

async function tabToLanguageSwitch(page, switchLink, javaScriptEnabled) {
  if (javaScriptEnabled) {
    await page.waitForFunction(() => window.wb?.isReady);
  }
  await page.keyboard.press('Tab');
  await expect(page.locator('#wb-tphp a[href="#wb-cont"]')).toBeFocused();
  await page.keyboard.press('Tab');
  if (await page.locator('#wb-tphp a[href*="wbdisable=true"]:focus').count()) {
    await page.keyboard.press('Tab');
  }
  await expect(switchLink).toBeFocused();
}

for (const home of homePages) {
  test(`${home.language} skip link appears on Tab and moves focus to main`, async ({ page }) => {
    await page.goto(home.path);
    await page.waitForFunction(() => window.wb?.isReady);

    const skipLink = page.getByRole('link', { name: home.skipLink });
    await page.keyboard.press('Tab');
    await expect(skipLink).toBeFocused();
    await expect(skipLink).toBeInViewport();
    await page.keyboard.press('Enter');

    await expect(page).toHaveURL(`${home.path}#wb-cont`);
    await expect(page.getByRole('main')).toBeFocused();
  });

  test(`${home.language} navigation fits and links to content`, async ({ page }) => {
    await page.goto(home.path);
    const navigation = page.getByRole('navigation', { name: home.navigation });
    const homeLink = navigation.locator('a[aria-current="page"]');
    const destinationLink = navigation.getByRole('link', { name: home.navigationLink });

    await expect(page.getByRole('navigation', { name: home.breadcrumb })
      .locator('[aria-current="page"]')).toBeVisible();
    for (const link of await navigation.getByRole('link').all()) {
      await expect(link).toBeInViewport({ ratio: 1 });
    }
    await expect(homeLink).toHaveAttribute('href', './');
    const fitsViewport = await page.evaluate(() =>
      document.documentElement.scrollWidth === document.documentElement.clientWidth);
    expect(fitsViewport).toBe(true);

    await destinationLink.press('Enter');
    await expect(page).toHaveURL(home.destination);
    if (home.focusTarget) {
      await expect(page.locator(home.focusTarget)).toBeFocused();
    } else {
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(home.navigationLink);
    }
  });

  test(`${home.language} loads the matching WET locale and GCWeb assets locally`, async ({ page }) => {
    const localAssets = new Set();
    const pageErrors = [];
    const failedResponses = [];
    const externalRequests = [];
    page.on('pageerror', error => pageErrors.push(error.message));
    page.on('requestfailed', request => failedResponses.push(request.url()));
    page.on('request', request => {
      if (new URL(request.url()).hostname !== '127.0.0.1') {
        externalRequests.push(request.url());
      }
    });
    page.on('response', response => {
      const url = new URL(response.url());
      if (response.ok()) {
        localAssets.add(url.pathname);
      } else {
        failedResponses.push(`${response.status()} ${url.pathname}`);
      }
    });

    await page.goto(home.path);
    await page.waitForFunction(language => window.wb?.isReady && window.wb.lang === language,
      home.language);
    await page.evaluate(async () => { await document.fonts.ready; });

    expect([...localAssets]).toEqual(expect.arrayContaining([
      '/vendor/GCWeb/css/theme.min.css',
      '/vendor/GCWeb/js/theme.min.js',
      '/vendor/wet-boew/js/jquery/2.2.4/jquery.min.js',
      '/vendor/wet-boew/js/wet-boew.min.js',
      `/vendor/wet-boew/js/i18n/${home.language}.min.js`,
    ]));
    expect(pageErrors).toEqual([]);
    expect(failedResponses).toEqual([]);
    expect(externalRequests).toEqual([]);
  });
}

for (const javaScriptEnabled of [true, false]) {
  test.describe(javaScriptEnabled ? 'with scripts' : 'without scripts', () => {
    test.use({ javaScriptEnabled });

    test('switches from English to French and back using the keyboard', async ({ page }) => {
      await page.goto('/');
      const french = page.getByRole('link', { name: 'Français', exact: true });
      await expect(french).toHaveAttribute('lang', 'fr');
      await expect(french).toHaveAttribute('hreflang', 'fr');
      await tabToLanguageSwitch(page, french, javaScriptEnabled);
      await page.keyboard.press('Enter');

      await expect(page).toHaveURL('/fr/');
      await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('Portail accessible des services publics');

      const english = page.getByRole('link', { name: 'English', exact: true });
      await expect(english).toHaveAttribute('lang', 'en');
      await expect(english).toHaveAttribute('hreflang', 'en');
      await tabToLanguageSwitch(page, english, javaScriptEnabled);
      await page.keyboard.press('Enter');

      await expect(page).toHaveURL('/');
      await expect(page.locator('html')).toHaveAttribute('lang', 'en');
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('Accessible Public Services Portal');
    });
  });
}
