import type { Locator, Page } from '@playwright/test';

export class CropCatalogPage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.locator('a[href="/crops"]').click();
  }

  get searchInput(): Locator {
    return this.page.getByRole('textbox', { name: 'Search by Crop Name or Keyword...' });
  }

  get rowsPerPage(): Locator {
    return this.page.getByRole('combobox', { name: 'Rows per page' });
  }

  get nextPageButton(): Locator {
    return this.page.getByRole('button', { name: 'Go to next page' });
  }

  get paginationSummary(): Locator {
    return this.page.getByText(/Showing \d+-\d+ entries of \d+/);
  }

  cropRow(name: string): Locator {
    return this.page.getByRole('row').filter({ hasText: name });
  }

  cropCell(name: string, index: number): Locator {
    return this.cropRow(name).getByRole('cell').nth(index);
  }

  editCropButton(name: string): Locator {
    return this.cropRow(name).getByRole('button', { name: 'Edit crop' });
  }

  columnHeader(name: string): Locator {
    return this.page.getByRole('columnheader', { name, exact: true });
  }

  text(text: string | RegExp): Locator {
    return this.page.getByText(text);
  }

  async search(query: string): Promise<void> {
    await this.searchInput.fill(query);
  }
}
