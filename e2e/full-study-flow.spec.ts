import { test, expect } from '@playwright/test';

test.describe('Full Study Flow', () => {
  test('should complete full study flow from home to completion', async ({ page }) => {
    // Start at home page
    await page.goto('/');
    await expect(page.locator('h1')).toContainText('Spanish Flashcards');
    
    // Navigate to study mode
    await page.getByRole('button', { name: /Study Mode/i }).click();
    await expect(page).toHaveURL('/study');
    
    // Select animals category
    await page.getByRole('button', { name: /animals/i }).click();
    await expect(page).toHaveURL(/\/study\/session\?category=animals/);
    
    // Verify study session started
    await expect(page.locator('h1')).toContainText('Study Mode');
    await expect(page.locator('.progress-text')).toContainText('Card 1 of 4');
    
    // Study all cards
    const flashcard = page.locator('.flashcard');
    for (let i = 0; i < 4; i++) {
      // Verify current card number
      await expect(page.locator('.progress-text')).toContainText(`Card ${i + 1} of 4`);
      
      // Flip card
      await flashcard.click();
      await page.waitForTimeout(700);
      
      // Verify English is shown
      await expect(page.locator('.flashcard-label')).toContainText('English');
      
      // Answer (alternate for testing)
      if (i % 2 === 0) {
        await page.getByRole('button', { name: /I got it right/i }).click();
      } else {
        await page.getByRole('button', { name: /I got it wrong/i }).click();
      }
      
      await page.waitForTimeout(300);
    }
    
    // Verify completion screen
    await expect(page.locator('h1')).toContainText('Study Session Complete');
    await expect(page.locator('.stat-value')).toContainText('4'); // Total cards
    
    // Navigate back to home
    await page.getByRole('button', { name: /Back to Home/i }).click();
    await expect(page).toHaveURL('/');
  });

  test('should work with different categories', async ({ page }) => {
    const categories = ['animals', 'food', 'verbs'];
    
    for (const category of categories) {
      await page.goto(`/study/session?category=${category}`);
      
      await expect(page.locator('h1')).toContainText('Study Mode');
      
      // Verify cards are displayed
      const flashcard = page.locator('.flashcard');
      await expect(flashcard).toBeVisible();
      
      // Flip first card
      await flashcard.click();
      await page.waitForTimeout(700);
      
      // Verify buttons appear
      await expect(page.getByRole('button', { name: /I got it right/i })).toBeVisible();
      await expect(page.getByRole('button', { name: /I got it wrong/i })).toBeVisible();
    }
  });
});

