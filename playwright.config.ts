import { defineConfig } from '@playwright/test';

// Browser tests run against the built site (npm run build first), on a port of their own
// so they never pick up a development server that happens to be running on 4321.
// On a machine without Playwright's own browser, use the installed Chrome: PW_CHANNEL=chrome npm test
export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  reporter: process.env.CI ? 'github' : 'list',
  webServer: {
    command: 'npm run preview -- --port 4399 --ignore-lock',
    url: 'http://localhost:4399',
    reuseExistingServer: false,
  },
  use: {
    baseURL: 'http://localhost:4399',
    channel: process.env.PW_CHANNEL,
  },
  projects: [
    { name: 'laptop', use: { viewport: { width: 1440, height: 900 } } },
    { name: 'phone', use: { viewport: { width: 390, height: 844 } } },
  ],
});
