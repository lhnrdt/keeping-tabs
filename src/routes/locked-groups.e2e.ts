import { expect, test, type Page } from '@playwright/test';
import { open } from './e2e-helpers';

/** An encrypted group as Anna, then this device loses its keys; returns the group's address */
async function lockedGroup(page: Page, name: string, others: string[]) {
	await open(page, '/new');
	await page.getByLabel('Group name').fill(name);
	await page.getByLabel('Your name').fill('Anna');
	for (const other of others) {
		await page.getByLabel('Add a person').fill(other);
		await page.getByLabel('Add a person').press('Enter');
	}
	await page.getByRole('button', { name: 'Create group' }).click();
	await expect(page.getByTestId('identity')).toHaveText('Anna');
	const groupUrl = page.url().split('#')[0];
	await page.evaluate(
		() =>
			new Promise((done) => {
				const request = indexedDB.deleteDatabase('keeping-tabs-keys');
				request.onsuccess = request.onerror = request.onblocked = done;
			})
	);
	await open(page, groupUrl);
	await expect(page.getByText('Open this group with its link')).toBeVisible();
	return groupUrl;
}

test('a group this device can’t read can still be left (#110)', async ({ page }) => {
	await lockedGroup(page, 'Lost trip', ['Ben']);
	await page.getByRole('button', { name: 'Leave group' }).click();
	await page.getByRole('dialog').getByRole('button', { name: 'Leave group' }).click();
	await expect(page).toHaveURL(/\/$/);
	await expect(page.getByRole('link', { name: /Lost trip|••••••/ })).toHaveCount(0);
});

test('a group this device can’t read, with nobody else in it, can be deleted (#110)', async ({
	page
}) => {
	await lockedGroup(page, 'Old import', []);
	await page.getByRole('button', { name: 'Delete group' }).click();
	await page.getByRole('dialog').getByRole('button', { name: 'Delete' }).click();
	await expect(page).toHaveURL(/\/$/);
	await expect(page.getByRole('region', { name: 'Recently deleted' })).toBeVisible();
});
