const { defineConfig } = require('@playwright/test');

const baseURL = 'http://127.0.0.1:4174';
const desktop = { width: 1280, height: 800 };
const narrow = { width: 320, height: 800 };

module.exports = defineConfig({
  testDir: './tests',
  use: { baseURL },
  projects: ['chromium', 'firefox', 'webkit'].flatMap(browserName => [
    { name: `${browserName}-desktop`, use: { browserName, viewport: desktop } },
    {
      name: `${browserName}-narrow`,
      use: {
        browserName,
        viewport: narrow,
        // Playwright supports mobile viewport emulation in Chromium and WebKit.
        isMobile: browserName !== 'firefox',
        hasTouch: browserName !== 'firefox',
      },
    },
  ]),
  webServer: {
    command: 'npx --no-install http-server docs -a 127.0.0.1 -p 4174 -c-1',
    url: baseURL,
  },
});
