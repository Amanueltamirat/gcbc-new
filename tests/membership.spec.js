import { test, expect } from '@playwright/test';

test.describe('Membership Workflow (Signup -> Admin Approval -> Member Access)', () => {
  
  // Increase timeout to 60 seconds so our debugger has time to run
  test.setTimeout(60000);

  const uniqueEmail = `e2e_${Date.now()}@gmail.com`;
  const password = 'Password123!';

  test('New member can sign up, get approved by admin, and access the feed', async ({ page }) => {
    
    // ---------------------------------------------------------
    // STEP 1: User Signs Up
    // ---------------------------------------------------------
    await page.goto('/signup');
    
    await page.getByLabel('Full name').fill('E2E Test Member');
    await page.getByLabel('Email').fill(uniqueEmail);
    await page.getByLabel('Password', { exact: true }).fill(password);
    await page.getByLabel('Confirm password').fill(password);
    await page.getByRole('button', { name: 'Request an Account' }).click();

    await expect(page.getByRole('heading', { name: 'Registration received' })).toBeVisible();

    // ---------------------------------------------------------
    // STEP 2: Admin Approves the User
    // ---------------------------------------------------------
    await page.goto('/signin');
    await page.getByLabel('Email').fill('solascriptura123ere@gmail.com');
    await page.getByLabel('Password').fill('solascriptura@123');
    await page.getByRole('button', { name: 'Sign In' }).click();
    await expect(page).toHaveURL('/');

    await page.getByRole('link', { name: /Manage Members/i }).click();
    await expect(page).toHaveURL('/admin/members');
    
    const userCard = page.locator('div.rounded-lg').filter({ hasText: uniqueEmail }).first();
    await expect(userCard).toBeVisible();
    
    await userCard.getByRole('button', { name: 'Approve' }).click();

    // Wait for the UI to update
    await expect(userCard.getByRole('button', { name: 'Approve' })).not.toBeVisible({ timeout: 10000 });
    
    // Give MongoDB a moment to commit the approval
    await page.waitForTimeout(2000); 

    // ---------------------------------------------------------
    // STEP 3: User Logs In and Accesses Member Feed
    // ---------------------------------------------------------
    // Instead of clicking Sign Out, just clear the token and reload
    await page.evaluate(() => localStorage.clear());
    await page.goto('/signin');
    
    await page.getByLabel('Email').fill(uniqueEmail);
    await page.getByLabel('Password').fill(password);
    await page.getByRole('button', { name: 'Sign In' }).click();

    // 🚨 ULTIMATE DEBUGGER 🚨
    try {
      await expect(page).toHaveURL('/', { timeout: 15000 });
    } catch (error) {
      console.log('\n========================================');
      console.log('❌ LOGIN FAILED.');
      console.log('CURRENT URL IS:', page.url());
      
      const alert = page.getByRole('alert');
      if (await alert.count() > 0) {
        console.log('❌ ERROR ON SCREEN:', await alert.innerText());
      } else {
        console.log('❌ NO ALERT ON SCREEN. Page body text:');
        console.log((await page.locator('body').innerText()).substring(0, 100));
      }
      console.log('========================================\n');
      throw error;
    }

    // Access the protected member feed via Navbar
    await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Members' }).click();
    await expect(page).toHaveURL('/members');
  });
});