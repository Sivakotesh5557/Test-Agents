import type { Locator, Page } from '@playwright/test';

export type InfestationAction = 'Details' | 'Symptoms';

export class InfestationReferencePage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.locator('a[href="/infestation"]').click();
  }

  get cropFilter(): Locator {
    return this.page.getByRole('combobox').nth(0);
  }

  get statusFilter(): Locator {
    return this.page.getByRole('combobox').nth(1);
  }

  get searchInput(): Locator {
    return this.page.getByRole('textbox', { name: 'Search' });
  }

  get addInfestationButton(): Locator {
    return this.page.getByRole('button', { name: 'Add Infestation' });
  }

  infestationRow(name: string): Locator {
    return this.page.getByRole('row').filter({ hasText: name });
  }

  actionButton(infestationName: string, action: InfestationAction): Locator {
    return this.infestationRow(infestationName).getByRole('button', { name: action });
  }

  lifecycleImageControl(infestationName: string): Locator {
    return this.infestationRow(infestationName).getByRole('button', { name: /Preview .* lifecycle|Upload image/ });
  }

  columnHeader(name: string): Locator {
    return this.page.getByRole('columnheader', { name, exact: true });
  }

  text(text: string | RegExp): Locator {
    return this.page.getByText(text);
  }

  get resetButton(): Locator {
    return this.page.getByRole('button', { name: 'Reset' });
  }

  get detailsHeading(): Locator {
    return this.page.getByRole('heading', { name: 'Infestation Level Details' });
  }

  get backButton(): Locator {
    return this.page.getByRole('button', { name: 'Back' });
  }

  recommendationRow(severity: string): Locator {
    return this.page.getByRole('row').filter({ hasText: severity });
  }

  levelPreviewButton(severity: string): Locator {
    return this.page.getByRole('button', { name: new RegExp(`Preview ${severity} level`, 'i') });
  }

  lifecyclePreviewButton(infestation: string): Locator {
    return this.page.getByRole('button', { name: `Preview ${infestation} lifecycle` });
  }

  lifecyclePreviewDialog(infestation: string, crop: string): Locator {
    return this.page.getByRole('dialog', { name: `${infestation} (on ${crop})` });
  }

  lifecyclePreviewImage(infestation: string, crop: string): Locator {
    return this.lifecyclePreviewDialog(infestation, crop).getByRole('img', { name: `${infestation} lifecycle` });
  }

  async chooseCrop(crop: string): Promise<void> {
    await this.cropFilter.click();
    await this.page.getByRole('option', { name: crop, exact: true }).click();
  }

  async chooseStatus(status: string): Promise<void> {
    await this.statusFilter.click();
    await this.page.getByRole('option', { name: status, exact: true }).click();
  }

  async search(query: string): Promise<void> {
    await this.searchInput.fill(query);
  }

  async resetFilters(): Promise<void> {
    await this.resetButton.click();
  }

  async openDetails(infestationName: string): Promise<void> {
    await this.actionButton(infestationName, 'Details').click();
  }

  async openSymptoms(infestationName: string): Promise<void> {
    await this.actionButton(infestationName, 'Symptoms').click();
  }

  async previewLifecycle(infestationName: string): Promise<void> {
    await this.lifecyclePreviewButton(infestationName).click();
  }

  async closeLifecyclePreview(infestation: string, crop: string): Promise<void> {
    await this.lifecyclePreviewDialog(infestation, crop).getByRole('button', { name: 'close' }).click();
  }
}
