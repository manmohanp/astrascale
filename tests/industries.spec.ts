// The industry explorer: tabs on a laptop, an accordion on a phone, and every industry readable with scripts off.
import { expect, test } from '@playwright/test';

test('laptop: picking an industry shows its panel, by click and by keyboard', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'laptop', 'Tabs show on wide screens');
  await page.goto('/industries');
  const tabs = page.locator('#industries [role="tab"]');
  await expect(tabs.first()).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('#banking')).toBeVisible();
  await expect(page.locator('#telecom')).toBeHidden();

  await page.locator('#telecom-tab').click();
  await expect(page.locator('#telecom')).toBeVisible();
  await expect(page.locator('#banking')).toBeHidden();
  await expect(page).toHaveURL(/#telecom$/);

  await page.keyboard.press('End');
  await expect(tabs.last()).toBeFocused();
  await expect(tabs.last()).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('Home');
  await expect(page.locator('#banking')).toBeVisible();
  // No accordion buttons are left in the headings on a wide screen.
  await expect(page.locator('#industries .acc-toggle')).toHaveCount(0);
});

test('phone: industries fold into an accordion with one open at a time', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'phone', 'The accordion shows on narrow screens');
  await page.goto('/industries');
  const toggles = page.locator('#industries .acc-toggle');
  await expect(toggles.first()).toHaveAttribute('aria-expanded', 'true');
  await toggles.nth(2).click();
  await expect(toggles.nth(2)).toHaveAttribute('aria-expanded', 'true');
  await expect(toggles.first()).toHaveAttribute('aria-expanded', 'false');
});

test('a link to one industry opens it', async ({ page }) => {
  await page.goto('/industries#insurance');
  await expect(page.locator('#insurance [data-panel-body]')).toBeVisible();
  await expect(page.locator('#banking [data-panel-body]')).toBeHidden();
});

test('going from narrow to wide leaves no accordion buttons behind', async ({ page }) => {
  await page.setViewportSize({ width: 820, height: 900 });
  await page.goto('/industries');
  await expect(page.locator('#industries .acc-toggle').first()).toBeVisible();
  await page.setViewportSize({ width: 1280, height: 900 });
  await expect(page.locator('#industries .acc-toggle')).toHaveCount(0);
  await expect(page.locator('#industries [role="tabpanel"]')).toHaveCount(9);
});

test('with scripts off, every industry is on the page and visible', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/industries');
  const panels = page.locator('#industries [data-panel]');
  await expect(panels).toHaveCount(9);
  for (const panel of await panels.all()) await expect(panel).toBeVisible();
  await context.close();
});
