// The interactive parts of the home page.
import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('value cards: the next button moves the row along', async ({ page }) => {
  const count = page.locator('[data-carousel-count]');
  await expect(count).toHaveText('1 of 6');
  await expect(page.getByRole('button', { name: 'Previous' })).toHaveAttribute('aria-disabled', 'true');
  await page.getByRole('button', { name: 'Next' }).click();
  await expect(count).toHaveText('2 of 6');
});

test('what we offer: tabs on a laptop, every panel stacked on a phone', async ({ page }, testInfo) => {
  const panels = page.locator('#what-we-offer [data-panel]');
  if (testInfo.project.name === 'phone') {
    for (const panel of await panels.all()) await expect(panel).toBeVisible();
    return;
  }
  const tabs = page.locator('#what-we-offer [role="tab"]');
  await expect(panels.nth(0)).toBeVisible();
  await expect(panels.nth(2)).toBeHidden();
  await tabs.nth(2).click();
  await expect(tabs.nth(2)).toHaveAttribute('aria-selected', 'true');
  await expect(panels.nth(2)).toBeVisible();
  await expect(panels.nth(0)).toBeHidden();
  // Arrow keys move between tabs.
  await page.keyboard.press('ArrowDown');
  await expect(tabs.nth(3)).toBeFocused();
  await expect(panels.nth(3)).toBeVisible();
  await page.keyboard.press('Home');
  await expect(panels.nth(0)).toBeVisible();
});

test('STEAMforge: one panel is open at a time, by click or keyboard', async ({ page }) => {
  const cards = page.locator('[data-steam-card]');
  await expect(cards.nth(0)).toHaveAttribute('data-open', 'true');
  await expect(page.locator('#steam-cycle')).toBeHidden();
  // A click anywhere on a closed panel opens it.
  await cards.nth(1).click({ position: { x: 20, y: 20 } });
  await expect(cards.nth(1)).toHaveAttribute('data-open', 'true');
  await expect(page.locator('#steam-cycle')).toBeVisible();
  await expect(page.locator('#steam-forge')).toBeHidden();
  // The heading button works from the keyboard.
  const valueButton = cards.nth(2).getByRole('button');
  await valueButton.focus();
  await page.keyboard.press('Enter');
  await expect(valueButton).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('#steam-value')).toBeVisible();
});

test('with scripts off, every panel and offer is still readable', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/');
  for (const id of ['#steam-forge', '#steam-cycle', '#steam-value']) await expect(page.locator(id)).toBeVisible();
  for (const panel of await page.locator('#what-we-offer [data-panel]').all()) await expect(panel).toBeVisible();
  await context.close();
});
