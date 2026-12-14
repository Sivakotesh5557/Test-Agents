// spec: specs/test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { DashboardPage } from '../pages/DashboardPage';
import { LoginPage } from '../pages/LoginPage';
import { ProjectDirectoryPage } from '../pages/ProjectDirectoryPage';
import { getAuthorizedCredentials } from '../testEnv';

test.describe('Core user operations', () => {
  test('Find a project and inspect its configuration', async ({ page }) => {
    const { username, password } = getAuthorizedCredentials();
    const login = new LoginPage(page);
    const dashboard = new DashboardPage(page);
    const projects = new ProjectDirectoryPage(page);

    // 1. Open Projects and inspect the client filter, project-name search, project cards, and View action.
    await login.open();
    await login.signIn(username, password);
    await expect(dashboard.dashboardHeading).toBeVisible();
    await projects.open();
    await expect(projects.clientFilter).toBeVisible();
    await expect(projects.projectSearch).toBeVisible();
    await expect(projects.projectHeading('Niruthi_DRF_General')).toBeVisible();
    await expect(projects.text('Unique ID:project_007')).toBeVisible();
    await expect(projects.text('Active').first()).toBeVisible();
    await expect(projects.text(/^Andhra Pradesh \(1\)$/)).toBeVisible();
    await expect(projects.text(/^Maize \(2\), Mustard, Paddy \(22\)$/)).toBeVisible();
    await expect(projects.text('30/07/2026')).toBeVisible();
    await expect(projects.viewButtons.first()).toBeVisible();

    // 2. Choose a client with seeded projects and search for a known project belonging to that client.
    await projects.chooseClient('Niruthi');
    await projects.searchProject('qa-project-does-not-exist-000');
    await expect(
      projects.projectHeading('No projects found for the selected client'),
    ).toBeVisible();

    await projects.searchProject('Niruthi_DRF_General');
    await expect(projects.projectHeading('Niruthi_DRF_General')).toBeVisible();
    await expect(projects.text('Unique ID:project_007')).toBeVisible();

    // 3. View the matching project configuration.
    await projects.openProjectDetails('Niruthi_DRF_General');
    await expect(projects.detailHeading('Niruthi_DRF_General')).toBeVisible();
    await expect(projects.detailText('Niruthi')).toBeVisible();
    await expect(projects.detailText('Andhra Pradesh')).toBeVisible();
    await expect(projects.detailText('Srikakulam')).toBeVisible();
    await expect(projects.detailText('Maize')).toBeVisible();
    await expect(projects.detailText('Mustard')).toBeVisible();
    await expect(projects.detailText('Paddy')).toBeVisible();
    await expect(projects.detailText('30/07/2026')).toBeVisible();
    await expect(projects.detailText('Active')).toBeVisible();

    // 4. Close the detail view and clear the search.
    await projects.closeDetails();
    await expect(projects.detailsDialog()).toBeHidden();
    await projects.searchProject('');
    await expect(projects.projectHeading('Niruthi_DRF_General')).toBeVisible();
    await expect(projects.projectHeading('Niruthi_General')).toBeVisible();
  });
});
