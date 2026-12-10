import { test, expect } from '@playwright/test';

test.describe('Admin Sermon Management', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('i18nextLng', 'en'));
    
    // Log in before each test
    await page.goto('/signin');
    await page.getByTestId('signin-email').fill('solascriptura123ere@gmail.com');
    await page.getByTestId('signin-password').fill('solascriptura@123');
    await page.getByTestId('signin-submit').click();
    await expect(page).toHaveURL('/');
  });

  test('Admin can create a new sermon', async ({ page }) => {
    await page.goto('/sermons/new');
    
    const uniqueTitle = `E2E Test Sermon ${Date.now()}`;
    
    // Using the data-testid we just added
    await page.getByTestId('sermon-input-title').fill(uniqueTitle);
    await page.getByTestId('sermon-input-preacher').fill('John Doe');
    await page.getByTestId('sermon-input-series').fill('Test Series');
    await page.getByTestId('sermon-input-scripture').fill('John 3:16');
    await page.getByTestId('sermon-input-youtubeId').fill('dQw4w9WgXcQ');
    await page.getByTestId('sermon-input-description').fill('Automated test description.');
    
    await page.getByTestId('sermon-submit').click();

    // Verify it redirects to the detail page and shows the title
    await expect(page).toHaveURL(/.*\/sermons\/.+/);
    await expect(page.locator('h1')).toContainText(uniqueTitle);
  });
});