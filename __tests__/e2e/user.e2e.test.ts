import { test, expect } from '@playwright/test';

// User end-to-end tests
test.describe('User Profile Management', () => {
  test('User can update profile', async ({ page }) => {
    await page.goto('/login');
    await page.fill('#username', 'testuser');
    await page.fill('#password', 'password123');
    await page.click('#login-button');
    await page.goto('/profile/testuser');
    await page.fill('#bio', 'Updated bio');
    await page.click('#save-button');
    await expect(page.locator('#bio')).toHaveText('Updated bio');
  });

  test('User can view connections', async ({ page }) => {
    await page.goto('/login');
    await page.fill('#username', 'testuser');
    await page.fill('#password', 'password123');
    await page.click('#login-button');
    await page.goto('/connections');
    await expect(page.locator('.connection-item')).toHaveCount(5);
  });
});