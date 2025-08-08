import { chromium, expect } from '@playwright/test';

// Example end-to-end test for user registration

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('http://localhost:3000/register');

  await page.fill('#username', 'e2euser');
  await page.fill('#email', 'e2euser@example.com');
  await page.fill('#password', 'e2epassword');
  await page.click('#register-button');

  await page.waitForSelector('#welcome-message');
  const welcomeMessage = await page.textContent('#welcome-message');
  expect(welcomeMessage).toContain('Welcome, e2euser');

  await browser.close();
})();