import { test, expect } from '@playwright/test';

test.describe('Membership Workflow', () => {
  test.setTimeout(60000);
  
  const uniqueEmail = `e2e_${Date.now()}@gmail.com`;
  const password = 'Password123!';

  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('i18nextLng', 'en'));
  });

  test('New member signup, approval, and access', async ({ page }) => {
    
    // STEP 1: Sign Up
    await page.goto('/signup');
    await page.getByTestId('signup-name').fill('E2E Test Member');
    await page.getByTestId('signup-email').fill(uniqueEmail);
    await page.getByTestId('signup-password').fill(password);
    await page.getByTestId('signup-confirm-password').fill(password);
    await page.getByTestId('signup-submit').click();
    
    // Verify success screen
    await expect(page.getByTestId('signup-success-heading')).toBeVisible();

    // STEP 2: Admin Approves
    await page.goto('/signin');
    await page.getByTestId('signin-email').fill('solascriptura123ere@gmail.com');
    await page.getByTestId('signin-password').fill('solascriptura@123');
    await page.getByTestId('signin-submit').click();
    await expect(page).toHaveURL('/');

    // Navigate to members page using the Navbar test ID
    await page.getByTestId('nav-manage-members').click();
    await expect(page).toHaveURL('/admin/members');
    
    // Find the user card
    const userCard = page.locator('div.rounded-lg').filter({ hasText: uniqueEmail }).first();
    await expect(userCard).toBeVisible();
    
    // Click Approve using the test ID we added
    await userCard.getByTestId('approve-btn').click();
    
    // Wait for the button to disappear (indicating successful approval)
    await expect(userCard.getByTestId('approve-btn')).not.toBeVisible({ timeout: 10000 });
    await page.waitForTimeout(2000); 

    // STEP 3: Member Logs In
    await page.evaluate(() => localStorage.clear());
    await page.goto('/signin');
    
    await page.getByTestId('signin-email').fill(uniqueEmail);
    await page.getByTestId('signin-password').fill(password);
    await page.getByTestId('signin-submit').click();
    
    await expect(page).toHaveURL('/', { timeout: 15000 });

    // Access member feed using the Navbar test ID
    await page.getByTestId('nav-members').click();
    await expect(page).toHaveURL('/members');
  });
});