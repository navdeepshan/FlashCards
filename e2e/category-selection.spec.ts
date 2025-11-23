import { test, expect } from '@playwright/test';

test.describe('Category Selection Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/study');
  });

  test('should display category selection page with mode badge', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Select a Category');
    await expect(page.locator('.mode-badge')).toContainText('Study Mode');
  });

  test('should display all three categories', async ({ page }) => {
    const animalsButton = page.getByRole('button', { name: /animals/i });
    const foodButton = page.getByRole('button', { name: /food/i });
    const verbsButton = page.getByRole('button', { name: /verbs/i });
    
    await expect(animalsButton).toBeVisible();
    await expect(foodButton).toBeVisible();
    await expect(verbsButton).toBeVisible();
  });

  test('should navigate to study session when animals category is selected', async ({ page }) => {
    await page.getByRole('button', { name: /animals/i }).click();
    
    await expect(page).toHaveURL(/\/study\/session\?category=animals/);
    await expect(page.locator('h1')).toContainText('Study Mode');
  });

  test('should navigate to study session when food category is selected', async ({ page }) => {
    await page.getByRole('button', { name: /food/i }).click();
    
    await expect(page).toHaveURL(/\/study\/session\?category=food/);
    await expect(page.locator('h1')).toContainText('Study Mode');
  });

  test('should navigate to study session when verbs category is selected', async ({ page }) => {
    await page.getByRole('button', { name: /verbs/i }).click();
    
    await expect(page).toHaveURL(/\/study\/session\?category=verbs/);
    await expect(page.locator('h1')).toContainText('Study Mode');
  });

  test('should have back to home button', async ({ page }) => {
    const backButton = page.getByRole('button', { name: /Back to Home/i });
    
    await expect(backButton).toBeVisible();
    
    await backButton.click();
    await expect(page).toHaveURL('/');
  });
});

