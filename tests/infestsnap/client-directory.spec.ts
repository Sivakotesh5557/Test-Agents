// spec: specs/test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { ClientDirectoryPage } from '../pages/ClientDirectoryPage';
import { DashboardPage } from '../pages/DashboardPage';
import { LoginPage } from '../pages/LoginPage';
import { getAuthorizedCredentials } from '../testEnv';

test.describe('Core user operations', () => {
  test('Search clients and validate adding a client', async ({ page }) => {
    const { username, password } = getAuthorizedCredentials();
    const login = new LoginPage(page);
    const dashboard = new DashboardPage(page);
    const clients = new ClientDirectoryPage(page);

    // 1. Open Clients and inspect the directory, then search a seeded client by name and phone; clear the search.
    await login.open();
    await login.signIn(username, password);
    await expect(dashboard.dashboardHeading).toBeVisible();
    await clients.open();
    for (const header of ['Name', 'Status', 'Actions', 'Client Id', 'Logo', 'Email', 'Phone']) {
      await expect(clients.columnHeader(header)).toBeVisible();
    }
    await clients.search('Niruthi');
    await expect(clients.clientRow('Niruthi')).toBeVisible();
    await clients.search('1234512345');
    await expect(clients.clientRow('1234512345')).toBeVisible();
    await clients.search('');
    await expect(clients.clientRow('DRF')).toBeVisible();
    await expect(clients.paginationLabel).toBeVisible();

    // 2. Search for a value that does not match any client.
    await clients.search('qa-no-such-client-000');
    await expect(clients.directoryText('No data found')).toBeVisible();

    // 3. Open Add and submit the client form with required fields blank.
    await clients.openAddForm();
    await expect(clients.addDialog).toBeVisible();
    await expect(clients.clientNameInput).toBeVisible();
    await expect(clients.clientEmailInput).toBeVisible();
    await expect(clients.contactNumberInput).toBeVisible();
    await expect(clients.logoUploadButton).toBeVisible();
    await expect(clients.activeStatus).toBeChecked();
    await clients.submitClientForm();
    await expect(clients.validationMessage(/Client name must contain|client name is required/i)).toBeVisible();
    await expect(clients.validationMessage(/Invalid email format|email is required/i)).toBeVisible();
    await expect(clients.validationMessage(/Phone number must be a 10-digit number|contact number is required/i)).toBeVisible();
    await expect(clients.confirmationDialog).toHaveCount(0);

    // 4. Enter invalid email and non-10-digit phone values and attempt submission.
    await clients.clientNameInput.fill('QA-Client-Invalid');
    await clients.clientEmailInput.fill('not-an-email');
    await clients.contactNumberInput.fill('12345');
    await clients.submitClientForm();
    await expect(clients.validationMessage(/Invalid email format/i)).toBeVisible();
    await expect(clients.validationMessage(/Phone number must be a 10-digit number/i)).toBeVisible();
    await expect(clients.confirmationDialog).toHaveCount(0);

    // 5. Create a uniquely named disposable QA client and rely on the QA reset for cleanup.
    const suffix = Date.now().toString();
    const clientName = `QA-Client-${suffix}`;
    const clientEmail = `qa.client.${suffix}@example.com`;
    const clientPhone = suffix.slice(-10).padStart(10, '0');
    await clients.clientNameInput.fill(clientName);
    await clients.clientEmailInput.fill(clientEmail);
    await clients.contactNumberInput.fill(clientPhone);
    await clients.submitClientForm();
    await expect(clients.confirmSaveButton).toBeVisible();
    await clients.confirmClientCreation();
    await expect(clients.addDialog).toHaveCount(0);
    await clients.search('');
    await clients.search(clientName);
    const createdClient = clients.clientRow(clientName);
    await expect(createdClient).toHaveCount(1);
    await expect(createdClient).toBeVisible();
    await expect(createdClient).toContainText(clientEmail);
    await expect(createdClient).toContainText(clientPhone);
    await expect(createdClient).toContainText('Active');
  });
});
