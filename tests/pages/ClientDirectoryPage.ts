import type { Locator, Page } from '@playwright/test';

export class ClientDirectoryPage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.locator('a[href="/manage-clients"]').click();
  }

  get searchInput(): Locator {
    return this.page.getByRole('textbox', { name: 'Search by Name or Phone' });
  }

  get addButton(): Locator {
    return this.page.getByRole('button', { name: 'Add' });
  }

  get addDialog(): Locator {
    return this.page.getByRole('dialog');
  }

  get clientNameInput(): Locator {
    return this.addDialog.getByRole('textbox', { name: 'Enter client name' });
  }

  get clientEmailInput(): Locator {
    return this.addDialog.getByRole('textbox', { name: 'Enter email address' });
  }

  get contactNumberInput(): Locator {
    return this.addDialog.getByRole('textbox', { name: 'Enter 10-digit phone number' });
  }

  get logoUploadButton(): Locator {
    return this.addDialog.getByRole('button', { name: 'Choose File' });
  }

  get activeStatus(): Locator {
    return this.addDialog.getByRole('radio', { name: 'Active', exact: true });
  }

  get createClientButton(): Locator {
    return this.addDialog.getByRole('button', { name: 'Create Client' });
  }

  get confirmSaveButton(): Locator {
    return this.page.getByRole('button', { name: 'Confirm & Save' });
  }

  get paginationLabel(): Locator {
    return this.page.getByText('Rows per page:');
  }

  columnHeader(name: string): Locator {
    return this.page.getByRole('columnheader', { name, exact: true });
  }

  clientRow(clientName: string): Locator {
    return this.page.getByRole('row').filter({
      has: this.page.getByRole('cell', { name: clientName, exact: true }),
    });
  }

  directoryText(text: string | RegExp): Locator {
    return this.page.getByText(text);
  }

  validationMessage(pattern: RegExp): Locator {
    return this.addDialog.getByText(pattern);
  }

  get confirmationDialog(): Locator {
    return this.page.getByRole('dialog', { name: /Confirm Creation/ });
  }

  async search(query: string): Promise<void> {
    await this.searchInput.fill(query);
  }

  async openAddForm(): Promise<void> {
    await this.addButton.click();
  }

  async submitClientForm(): Promise<void> {
    await this.createClientButton.click();
  }

  async confirmClientCreation(): Promise<void> {
    await this.confirmSaveButton.click();
  }
}
