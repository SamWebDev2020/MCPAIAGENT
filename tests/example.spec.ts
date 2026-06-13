import { test, expect } from '@playwright/test';
import { ExamplePage } from './pages/example.page';

test('loads google search and shows a result page', async ({ page }) => {
  const examplePage = new ExamplePage(page);

  await examplePage.goto();
  await examplePage.search('Playwright automation');

  await expect(page).toHaveURL(/google/);
  await expect(page.locator('body')).toContainText(/Playwright|automation/i);
});
