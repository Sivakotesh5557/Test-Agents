// spec: specs/test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { DashboardPage } from '../pages/DashboardPage';
import { InfestationReferencePage } from '../pages/InfestationReferencePage';
import { LoginPage } from '../pages/LoginPage';
import { getAuthorizedCredentials } from '../testEnv';

test.describe('Core user operations', () => {
  test('Filter infestations and inspect recommendations', async ({ page }) => {
    const { username, password } = getAuthorizedCredentials();
    const login = new LoginPage(page);
    const dashboard = new DashboardPage(page);
    const infestations = new InfestationReferencePage(page);

    // 1. Open Infestations and inspect its filters, search field, list columns, and actions.
    await login.open();
    await login.signIn(username, password);
    await expect(dashboard.dashboardHeading).toBeVisible();
    await infestations.open();
    await expect(infestations.cropFilter).toContainText('All Crops');
    await expect(infestations.statusFilter).toContainText('All');
    await expect(infestations.searchInput).toBeVisible();
    await expect(infestations.addInfestationButton).toBeVisible();
    for (const header of ['Infestation Name', 'Crop', 'Key Word', 'Lifecycle', 'Status', 'Actions']) {
      await expect(infestations.columnHeader(header)).toBeVisible();
    }
    const alternariaRow = infestations.infestationRow('Alternaria Leaf Spot');
    await expect(alternariaRow).toContainText('Apple');
    await expect(alternariaRow).toContainText('alternaria-leaf-spot');
    await expect(alternariaRow).toContainText('Active');
    await expect(infestations.lifecycleImageControl('Alternaria Leaf Spot')).toBeVisible();
    await expect(infestations.actionButton('Alternaria Leaf Spot', 'Details')).toBeVisible();
    await expect(infestations.actionButton('Alternaria Leaf Spot', 'Symptoms')).toBeVisible();

    // 2. Filter by crop and status, search for a known infestation, then restore the baseline list.
    await infestations.chooseCrop('Apple');
    await infestations.chooseStatus('Active');
    await infestations.search('Alternaria Leaf Spot');
    await expect(infestations.cropFilter).toContainText('Apple');
    await expect(infestations.statusFilter).toContainText('Active');
    await expect(alternariaRow).toHaveCount(1);
    await infestations.resetFilters();
    await expect(infestations.cropFilter).toContainText('All Crops');
    await expect(infestations.statusFilter).toContainText('All');
    await expect(infestations.resetButton).toBeDisabled();
    await expect(infestations.infestationRow('Leaf Miner')).toBeVisible();

    // 3. Inspect recommendations and symptoms, then preview and close an available lifecycle image.
    await infestations.openDetails('Alternaria Leaf Spot');
    await expect(infestations.detailsHeading).toBeVisible();
    await expect(infestations.text('Alternaria Leaf Spot')).toBeVisible();
    await expect(infestations.text('Apple')).toBeVisible();
    for (const [severity, content] of [
      ['low', /resistant cultivars/i],
      ['moderate', /good drainage/i],
      ['high', /overhead irrigation/i],
    ] as const) {
      await expect(infestations.recommendationRow(severity)).toContainText(content);
      await expect(infestations.recommendationRow(severity)).toContainText('365');
      await expect(infestations.levelPreviewButton(severity)).toBeVisible();
    }
    await expect(infestations.columnHeader('Recommendation')).toBeVisible();
    await expect(infestations.columnHeader('DAP')).toBeVisible();
    await infestations.backButton.click();
    await infestations.openSymptoms('Alternaria Leaf Spot');
    await expect(infestations.text('Alternaria Leaf Spot')).toBeVisible();
    await expect(infestations.text('Apple')).toBeVisible();
    await expect(infestations.columnHeader('Symptom Description')).toBeVisible();
    await expect(infestations.recommendationRow('High-')).toContainText('365');
    await infestations.backButton.click();
    await infestations.previewLifecycle('Leaf Miner');
    const lifecyclePreview = infestations.lifecyclePreviewDialog('Leaf Miner', 'Apple');
    await expect(infestations.lifecyclePreviewImage('Leaf Miner', 'Apple')).toBeVisible();
    await infestations.closeLifecyclePreview('Leaf Miner', 'Apple');
    await expect(lifecyclePreview).toHaveCount(0);
  });
});
