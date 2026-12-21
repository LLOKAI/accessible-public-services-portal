const { defineConfig } = require('@playwright/test');

const baseURL = 'http://127.0.0.1:4174';

module.exports = defineConfig({
  testDir: './tests',
  use: { baseURL, browserName: 'chromium' },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1280, height: 800 } } },
    {
      name: 'mobile',
      use: { viewport: { width: 320, height: 800 }, hasTouch: true, isMobile: true },
    },
  ],
  webServer: {
    command: 'npx --no-install http-server docs -a 127.0.0.1 -p 4174 -c-1',
    url: baseURL,
  },
});
