// tests/admin-crud.spec.js
import { test, expect } from '@playwright/test';

test.describe('Admin Sermon Management', () => {
  
  test.beforeEach(async ({ page }) => {
    // Log in before each test using the seeded admin
    await page.goto('/signin');
    await page.getByLabel('Email').fill('solascriptura123ere@gmail.com');
    await page.getByLabel('Password').fill('solascriptura@123');
    await page.getByRole('button', { name: 'Sign In' }).click();
    await expect(page).toHaveURL('/');
  });

  test('Admin can create a new sermon and view it', async ({ page }) => {
    await page.goto('/sermons/new');
    
    // Generate a unique title so we don't hit duplicate constraints
    const uniqueTitle = `E2E Test Sermon ${Date.now()}`;
    
    // Using getByPlaceholder because SermonForm.jsx relies on placeholders
    await page.getByPlaceholder('Sermon title').fill(uniqueTitle);
    await page.getByPlaceholder('Preacher name').fill('John Doe');
    await page.getByPlaceholder('Series').fill('Test Series');
    await page.getByPlaceholder('Scripture reference').fill('John 3:16');
    await page.getByPlaceholder('YouTube video ID').fill('dQw4w9WgXcQ'); // Sample ID
    await page.getByPlaceholder('Description…').fill('This is an automated test description.');

    // Submit the form
    await page.getByRole('button', { name: 'Create Sermon' }).click();

    // Wait for navigation and verify we are on the detail page
    // Your code does: navigate(`/sermons/${created.id}`)
    await expect(page).toHaveURL(/.*\/sermons\/.+/);
    
    // Verify the page displays the data we just entered
    await expect(page.locator('h1')).toContainText(uniqueTitle);
  });
});