import { expect, test } from '@playwright/test';

test('home page shows the name as its h1', async ({ page }) => {
	await page.goto('/');
	await expect(
		page.getByRole('heading', { level: 1, name: 'Mayer Starkman' })
	).toBeVisible();
});
