import { test, expect } from '@playwright/test';

test.describe('Home Page', () => {
  test('should display the home page with title and subtitle', async ({ page }) => {
    await page.goto('/');
    
    await expect(page.locator('h1')).toContainText('Spanish Flashcards');
    await expect(page.locator('.home-subtitle')).toContainText('Master Spanish vocabulary');
  });

  test('should display all navigation buttons', async ({ page }) => {
    await page.goto('/');
    
    const studyButton = page.getByRole('button', { name: /Study Mode/i });
    const quizButton = page.getByRole('button', { name: /Quiz Mode/i });
    const statsButton = page.getByRole('button', { name: /Statistics/i });
    
    await expect(studyButton).toBeVisible();
    await expect(quizButton).toBeVisible();
    await expect(statsButton).toBeVisible();
  });

  test('should navigate to study mode when Study Mode button is clicked', async ({ page }) => {
    await page.goto('/');
    
    await page.getByRole('button', { name: /Study Mode/i }).click();
    
    await expect(page).toHaveURL('/study');
    await expect(page.locator('h1')).toContainText('Select a Category');
  });

  test('should navigate to quiz mode when Quiz Mode button is clicked', async ({ page }) => {
    await page.goto('/');
    
    await page.getByRole('button', { name: /Quiz Mode/i }).click();
    
    await expect(page).toHaveURL('/quiz');
    await expect(page.locator('h1')).toContainText('Select a Category for Quiz');
  });

  test('should navigate to stats page when Statistics button is clicked', async ({ page }) => {
    await page.goto('/');
    
    await page.getByRole('button', { name: /Statistics/i }).click();
    
    await expect(page).toHaveURL('/stats');
    await expect(page.locator('h1')).toContainText('Statistics');
  });
});

