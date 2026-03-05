import { expect, test } from '@playwright/test';

test.describe('Smoke tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    // Dismiss rspack error overlay if present (non-fatal dev-mode warnings)
    const dismiss = page.frameLocator('iframe').getByRole('button', { name: 'Dismiss' });
    if (await dismiss.isVisible({ timeout: 2000 }).catch(() => false)) {
      await dismiss.click();
    }
  });

  test('shell loads with title', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'MFE Skeleton' })).toBeVisible();
  });

  test('remote one renders', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Remote One' })).toBeVisible();
  });

  test('remote two renders', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Remote Two' })).toBeVisible();
  });

  test('counter interaction on remote one', async ({ page }) => {
    const section = page.locator('section', { has: page.getByRole('heading', { name: 'Remote One' }) });
    const count = section.locator('.tabular-nums');
    await expect(count).toHaveText('0');

    await section.getByRole('button', { name: '+' }).click();
    await expect(count).toHaveText('1');
  });

  test('theme toggle adds dark class', async ({ page }) => {
    const html = page.locator('html');
    await expect(html).toHaveClass(/light/);

    await page.getByRole('button', { name: /mode/i }).click();
    await expect(html).toHaveClass(/dark/);
  });
});
