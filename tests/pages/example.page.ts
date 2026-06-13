import { Page, Locator } from '@playwright/test';

export class ExamplePage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly resultsHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.locator('textarea[name="q"]');
    this.resultsHeading = page.locator('h1');
  }

  async goto() {
    await this.page.goto('https://www.google.com');
  }

  async search(term: string) {
    await this.searchInput.fill(term);
    await this.searchInput.press('Enter');
  }
}
