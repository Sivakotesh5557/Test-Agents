import type { Locator, Page } from '@playwright/test';

export type DashboardFilter = 'client' | 'state' | 'district' | 'crop';
export type DashboardDateGroup = 'From Date' | 'To Date';

export class DashboardPage {
  constructor(private readonly page: Page) {}

  get dashboardHeading(): Locator {
    return this.page.getByRole('heading', { name: 'Dashboard' });
  }

  get signedInUserButton(): Locator {
    return this.page.getByRole('button', { name: 'Niruthi Super User' });
  }

  get kpiHeading(): Locator {
    return this.page.getByRole('heading', { name: 'High-Level KPI’s' });
  }

  get actionCenterHeading(): Locator {
    return this.page.getByRole('heading', { name: 'Action Center' });
  }

  get profileCompletionHeading(): Locator {
    return this.page.getByRole('heading', { name: 'Farmer Profile Completion' });
  }

  get chartHeadings(): Locator[] {
    return [
      this.page.getByRole('heading', { name: 'Notifications Sent' }),
      this.page.getByRole('heading', { name: 'Approvals Status' }),
    ];
  }

  get dateRangeValidation(): Locator {
    return this.page.getByText(/invalid date range|from date.*after.*to date|start date.*after.*end date/i);
  }

  getFilter(filter: DashboardFilter): Locator {
    const index: Record<DashboardFilter, number> = { client: 0, state: 1, district: 2, crop: 3 };
    return this.page.getByRole('combobox').nth(index[filter]);
  }

  async selectFilter(currentValue: string, option: string): Promise<void> {
    await this.page.getByText(currentValue, { exact: true }).click();
    await this.page.getByRole('option', { name: option, exact: true }).click();
  }

  dateGroup(name: DashboardDateGroup): Locator {
    return this.page.getByRole('group', { name });
  }

  datePart(group: DashboardDateGroup, part: 'Day' | 'Month' | 'Year'): Locator {
    return this.dateGroup(group).getByRole('spinbutton', { name: part });
  }

  async fillDate(group: DashboardDateGroup, day: string, month: string, year: string): Promise<void> {
    await this.datePart(group, 'Day').fill(day);
    await this.datePart(group, 'Month').fill(month);
    await this.datePart(group, 'Year').fill(year);
  }

  get selectedDateButtons(): Locator {
    return this.page.getByRole('button', { name: /selected date is/i });
  }

  get resetButton(): Locator {
    return this.page.getByRole('button', { name: 'Reset' });
  }
}
