import { test, expect } from '@playwright/test';

// Authentication end-to-end tests
test.describe('Authentication', () => {
  test('User can register', async ({ page }) => {
    await page.goto('/register');
    await page.fill('#username', 'testuser');
    await page.fill('#password', 'password123');
    await page.click('#register-button');
    await expect(page).toHaveURL('/dashboard');
  });

  test('User can login', async ({ page }) => {
    await page.goto('/login');
    await page.fill('#username', 'testuser');
    await page.fill('#password', 'password123');
    await page.click('#login-button');
    await expect(page).toHaveURL('/dashboard');
  });
});