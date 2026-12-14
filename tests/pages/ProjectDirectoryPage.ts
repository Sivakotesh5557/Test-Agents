import type { Locator, Page } from '@playwright/test';

export class ProjectDirectoryPage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.locator('a[href="/manage-projects"]').click();
  }

  get clientFilter(): Locator {
    return this.page.getByRole('combobox').nth(0);
  }

  get projectSearch(): Locator {
    return this.page.getByRole('textbox', { name: 'Search by Project Name...' });
  }

  get viewButtons(): Locator {
    return this.page.getByRole('button', { name: 'View' });
  }

  projectHeading(name: string): Locator {
    return this.page.getByRole('heading', { name, exact: true });
  }

  projectCard(name: string): Locator {
    return this.projectHeading(name).locator('xpath=../..');
  }

  text(text: string | RegExp): Locator {
    return this.page.getByText(text);
  }

  detailsDialog(): Locator {
    return this.page.getByRole('dialog');
  }

  detailHeading(name: string): Locator {
    return this.detailsDialog().getByRole('heading', { name, exact: true });
  }

  detailText(text: string): Locator {
    return this.detailsDialog().getByText(text, { exact: true });
  }

  async chooseClient(name: string): Promise<void> {
    await this.clientFilter.click();
    await this.page.getByRole('option', { name, exact: true }).click();
  }

  async searchProject(query: string): Promise<void> {
    await this.projectSearch.fill(query);
  }

  async openProjectDetails(name: string): Promise<void> {
    await this.projectCard(name).getByRole('button', { name: 'View' }).click();
  }

  async closeDetails(): Promise<void> {
    await this.page.keyboard.press('Escape');
  }
}
