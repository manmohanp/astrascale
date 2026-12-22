// Checks that apply to every page: it loads, reads well to search engines, fits the screen and passes accessibility rules.
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const pages = [
  { path: '/', name: 'Home' },
  { path: '/industries', name: 'Industries' },
  { path: '/about', name: 'About us' },
];

for (const { path, name } of pages) {
  test.describe(name, () => {
    test('loads with one headline, a title and a description', async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page).toHaveTitle(/AstraScale\.ai/);
      const description = await page.locator('meta[name="description"]').getAttribute('content');
      expect(description?.length).toBeGreaterThan(50);
      const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
      expect(canonical).toMatch(/^https:\/\/www\.astrascale\.ai/);
    });

    test('does not scroll sideways', async ({ page }) => {
      await page.goto(path);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });

    test('passes the automatic accessibility rules', async ({ page }) => {
      await page.goto(path);
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
      expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`)).toEqual([]);
    });

    test('ends with the closing card and the contact address', async ({ page }) => {
      await page.goto(path);
      await expect(page.locator('#contact')).toContainText('contact@astrascale.ai');
    });
  });
}

test('an unknown address shows the not-found page', async ({ page }) => {
  const response = await page.goto('/no-such-page');
  expect(response?.status()).toBe(404);
});

test('the menu button opens and closes the menu on a phone', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'phone', 'The menu button only shows on narrow screens');
  await page.goto('/');
  const button = page.getByRole('button', { name: 'Menu' });
  const menu = page.getByRole('navigation', { name: 'Main' });
  await expect(menu).toBeHidden();
  await button.click();
  await expect(menu).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  await expect(button).toBeFocused();
});
