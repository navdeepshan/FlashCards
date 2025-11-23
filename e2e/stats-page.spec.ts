import { test, expect } from '@playwright/test';

test.describe('Stats Page', () => {
  test('should display stats page', async ({ page }) => {
    await page.goto('/stats');
    
    await expect(page.locator('h1')).toContainText('Statistics');
    await expect(page.locator('.stats-subtitle')).toContainText('Track your learning progress');
  });

  test('should show placeholder message for Phase 5', async ({ page }) => {
    await page.goto('/stats');
    
    await expect(page.locator('.stats-placeholder')).toContainText('Statistics tracking will be implemented in Phase 5');
  });

  test('should have back to home button', async ({ page }) => {
    await page.goto('/stats');
    
    const backButton = page.getByRole('button', { name: /Back to Home/i });
    await expect(backButton).toBeVisible();
    
    await backButton.click();
    await expect(page).toHaveURL('/');
  });
});

