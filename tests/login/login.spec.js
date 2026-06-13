const { test, expect } = require('@playwright/test');

const loginUrl = 'https://www.rahulshettyacademy.com/loginpagePractise/';
const validUser = {
  username: 'rahulshettyacademy',
  password: 'Learning@830$3mK2',
};

test.describe('Login page tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(loginUrl, { waitUntil: 'domcontentloaded' });
    await expect(page.locator('#signInBtn')).toBeVisible();
  });

  test('logs in successfully with valid credentials', async ({ page }) => {
    await page.locator('#username').fill(validUser.username);
    await page.locator('#password').fill(validUser.password);
    await page.locator('#terms').check();
    await page.locator('#signInBtn').click();

    await expect(page).toHaveURL(/shop|angularpractice/i);
  });

  test('rejects invalid credentials and stays on the login page', async ({ page }) => {
    await page.locator('#username').fill('wronguser');
    await page.locator('#password').fill('wrongpassword');
    await page.locator('#terms').check();
    await page.locator('#signInBtn').click();
    await page.waitForTimeout(1500);

    await expect(page.locator('#signInBtn')).toBeVisible();
    await expect(page.locator('#username')).toBeVisible();
    await expect(page).toHaveURL(/loginpagePractise/i);
  });
});
