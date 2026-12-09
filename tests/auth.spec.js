// tests/auth.spec.js
import { test, expect } from '@playwright/test';

test.describe('Authentication & Protected Routes', () => {
  
  test('Guest is redirected to sign-in when accessing admin route', async ({ page }) => {
    // Try to go to a protected route
    await page.goto('/sermons/new');
    
    // Verify redirect to signin (based on your ProtectedRoute component logic)
    await expect(page).toHaveURL(/.*\/signin/);
  });

  test('Admin can sign in and access the admin dashboard', async ({ page }) => {
    await page.goto('/signin');
    
    // Using getByLabel because you properly used htmlFor and id in SignIn.jsx
    await page.getByLabel('Email').fill('solascriptura123ere@gmail.com');
    await page.getByLabel('Password').fill('solascriptura@123');
    
    // Using getByRole for accessibility
    await page.getByRole('button', { name: 'Sign In' }).click();

    // Verify successful login (redirects to '/' by default)
    await expect(page).toHaveURL('/');
    
    // Verify we can now access the protected route
    await page.goto('/sermons/new');
    await expect(page.locator('h1')).toContainText('Create a New Sermon');
  });

  test('Shows error message on invalid credentials', async ({ page }) => {
    await page.goto('/signin');
    
    await page.getByLabel('Email').fill('wrong@email.com');
    await page.getByLabel('Password').fill('wrongpassword');
    await page.getByRole('button', { name: 'Sign In' }).click();

    // Using the role="alert" you added to the error paragraph
    const errorAlert = page.getByRole('alert');
    await expect(errorAlert).toBeVisible();
    await expect(errorAlert).toContainText(/invalid|failed/i); // Adjust based on your API response
  });
});