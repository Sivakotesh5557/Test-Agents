// spec: specs/test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { CropCatalogPage } from '../pages/CropCatalogPage';
import { DashboardPage } from '../pages/DashboardPage';
import { LoginPage } from '../pages/LoginPage';
import { getAuthorizedCredentials } from '../testEnv';

test.describe('Core user operations', () => {
  test('Search and inspect the crop catalog', async ({ page }) => {
    const { username, password } = getAuthorizedCredentials();
    const login = new LoginPage(page);
    const dashboard = new DashboardPage(page);
    const crops = new CropCatalogPage(page);

    // 1. Open Crops and search for a seeded crop by name, then by keyword.
    await login.open();
    await login.signIn(username, password);
    await expect(dashboard.dashboardHeading).toBeVisible();
    await crops.open();
    const appleRow = crops.cropRow('Apple');
    await crops.search('Apple');
    await expect(appleRow).toBeVisible();
    await expect(appleRow).toContainText('apple');
    await expect(crops.cropCell('Apple', 3)).toHaveText('0');
    await expect(crops.cropCell('Apple', 4)).toHaveText('0');
    await expect(crops.cropCell('Apple', 5)).toHaveText('0');
    await expect(crops.cropCell('Apple', 6)).toHaveText('-');
    await expect(crops.cropCell('Apple', 7)).toHaveText('Active');
    await expect(crops.cropCell('Apple', 8)).toHaveText('No');
    await expect(crops.cropCell('Apple', 9)).toHaveText('No');
    for (const header of ['Crop Name', 'Key Word', 'Crop Varieties', 'Crop Stages', 'Practice Calendar', 'Seasons', 'Status', 'Is Sown', 'Has Double Pruning', 'Actions']) {
      await expect(crops.columnHeader(header)).toBeVisible();
    }
    await expect(crops.editCropButton('Apple')).toBeVisible();
    await crops.search('apple');
    await expect(appleRow).toBeVisible();

    // 2. Search for no matches, clear the search, and navigate to another catalog page.
    await crops.search('qa-crop-does-not-exist-000');
    await expect(crops.text('No results found')).toBeVisible();
    await crops.search('');
    await expect(crops.paginationSummary).toHaveText('Showing 1-10 entries of 15');
    await expect(appleRow).toBeVisible();
    await expect(crops.rowsPerPage).toContainText('10');
    await crops.nextPageButton.click();
    await expect(crops.paginationSummary).toHaveText('Showing 11-15 entries of 15');
    await expect(crops.cropRow('Paddy')).toBeVisible();
  });
});
