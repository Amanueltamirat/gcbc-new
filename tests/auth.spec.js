import { test, expect } from '@playwright/test';

test.describe('Authentication & Protected Routes', () => {
  
  test.beforeEach(async ({ page }) => {
    // Force language to English for deterministic tests
    await page.addInitScript(() => localStorage.setItem('i18nextLng', 'en'));
  });

  test('Guest is redirected to sign-in when accessing admin route', async ({ page }) => {
    await page.goto('/sermons/new');
    await expect(page).toHaveURL(/.*\/signin/);
  });

  test('Admin can sign in and access the admin dashboard', async ({ page }) => {
    await page.goto('/signin');
    
    await page.getByTestId('signin-email').fill('solascriptura123ere@gmail.com');
    await page.getByTestId('signin-password').fill('solascriptura@123');
    await page.getByTestId('signin-submit').click();

    await expect(page).toHaveURL('/');
    
    // Verify protected route access
    await page.goto('/sermons/new');
    await expect(page.getByTestId('sermon-input-title')).toBeVisible();
  });

  test('Shows error message on invalid credentials', async ({ page }) => {
    await page.goto('/signin');
    
    await page.getByTestId('signin-email').fill('wrong@email.com');
    await page.getByTestId('signin-password').fill('wrongpassword');
    await page.getByTestId('signin-submit').click();

    const errorAlert = page.getByRole('alert');
    await expect(errorAlert).toBeVisible();
  });
});