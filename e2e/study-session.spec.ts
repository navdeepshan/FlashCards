import { test, expect } from '@playwright/test';

test.describe('Study Session', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/study/session?category=animals');
  });

  test('should display study session with progress information', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Study Mode');
    await expect(page.locator('.progress-text')).toContainText('Card 1 of');
  });

  test('should display flashcard with Spanish word initially', async ({ page }) => {
    const flashcard = page.locator('.flashcard');
    await expect(flashcard).toBeVisible();
    
    // Check that Spanish label is visible
    await expect(page.locator('.flashcard-label')).toContainText('Spanish');
    
    // Check that Spanish text is displayed (should be one of the animals)
    const spanishText = await page.locator('.flashcard-text').textContent();
    expect(spanishText).toBeTruthy();
    expect(['el gato', 'el perro', 'el pájaro', 'el caballo']).toContain(spanishText);
  });

  test('should show "Click to flip" hint when card is not flipped', async ({ page }) => {
    await expect(page.locator('.flashcard-hint')).toContainText('Click to flip');
  });

  test('should flip card when clicked', async ({ page }) => {
    const flashcard = page.locator('.flashcard');
    
    // Card should not be flipped initially
    await expect(page.locator('.flashcard-label')).toContainText('Spanish');
    
    // Click to flip
    await flashcard.click();
    
    // Wait for flip animation
    await page.waitForTimeout(700);
    
    // After flip, should show English
    await expect(page.locator('.flashcard-label')).toContainText('English');
    
    // Hint should be gone
    await expect(page.locator('.flashcard-hint')).not.toBeVisible();
  });

  test('should display Right and Wrong buttons after flipping', async ({ page }) => {
    const flashcard = page.locator('.flashcard');
    
    // Buttons should not be visible before flip
    await expect(page.getByRole('button', { name: /I got it right/i })).not.toBeVisible();
    await expect(page.getByRole('button', { name: /I got it wrong/i })).not.toBeVisible();
    
    // Flip the card
    await flashcard.click();
    await page.waitForTimeout(700);
    
    // Buttons should now be visible
    const rightButton = page.getByRole('button', { name: /I got it right/i });
    const wrongButton = page.getByRole('button', { name: /I got it wrong/i });
    
    await expect(rightButton).toBeVisible();
    await expect(wrongButton).toBeVisible();
  });

  test('should move to next card when Right button is clicked', async ({ page }) => {
    const flashcard = page.locator('.flashcard');
    
    // Get initial card text
    const initialSpanish = await page.locator('.flashcard-text').textContent();
    
    // Flip and click right
    await flashcard.click();
    await page.waitForTimeout(700);
    await page.getByRole('button', { name: /I got it right/i }).click();
    
    // Should show next card (progress should update)
    await expect(page.locator('.progress-text')).toContainText('Card 2 of');
    
    // Card should reset to Spanish side
    await expect(page.locator('.flashcard-label')).toContainText('Spanish');
    
    // Should be a different card (if not the last one)
    const newSpanish = await page.locator('.flashcard-text').textContent();
    // If there are multiple cards, they should be different
    if (initialSpanish !== 'el caballo') { // Last card
      expect(newSpanish).not.toBe(initialSpanish);
    }
  });

  test('should move to next card when Wrong button is clicked', async ({ page }) => {
    const flashcard = page.locator('.flashcard');
    
    // Get initial card text
    const initialSpanish = await page.locator('.flashcard-text').textContent();
    
    // Flip and click wrong
    await flashcard.click();
    await page.waitForTimeout(700);
    await page.getByRole('button', { name: /I got it wrong/i }).click();
    
    // Should show next card
    await expect(page.locator('.progress-text')).toContainText('Card 2 of');
    
    // Card should reset to Spanish side
    await expect(page.locator('.flashcard-label')).toContainText('Spanish');
  });

  test('should track progress through all cards', async ({ page }) => {
    const flashcard = page.locator('.flashcard');
    
    // Go through all 4 animal cards
    for (let i = 1; i <= 4; i++) {
      await expect(page.locator('.progress-text')).toContainText(`Card ${i} of 4`);
      
      // Flip and answer
      await flashcard.click();
      await page.waitForTimeout(700);
      
      // Alternate between right and wrong for testing
      if (i % 2 === 0) {
        await page.getByRole('button', { name: /I got it right/i }).click();
      } else {
        await page.getByRole('button', { name: /I got it wrong/i }).click();
      }
      
      // Wait for next card to load
      await page.waitForTimeout(300);
    }
  });

  test('should show completion screen after all cards are reviewed', async ({ page }) => {
    const flashcard = page.locator('.flashcard');
    
    // Complete all 4 cards
    for (let i = 0; i < 4; i++) {
      await flashcard.click();
      await page.waitForTimeout(700);
      await page.getByRole('button', { name: /I got it right/i }).click();
      await page.waitForTimeout(300);
    }
    
    // Should show completion screen
    await expect(page.locator('h1')).toContainText('Study Session Complete');
    
    // Should show statistics
    await expect(page.locator('.stat-label', { hasText: 'Total Cards:' })).toBeVisible();
    await expect(page.locator('.stat-label', { hasText: 'Incorrect:' })).toBeVisible();
    await expect(page.locator('.stat-label', { hasText: 'Correct:' })).toBeVisible();
  });

  test('should track incorrect answers in completion screen', async ({ page }) => {
    const flashcard = page.locator('.flashcard');
    
    // Mark first two as wrong, last two as right
    for (let i = 0; i < 2; i++) {
      await flashcard.click();
      await page.waitForTimeout(700);
      await page.getByRole('button', { name: /I got it wrong/i }).click();
      await page.waitForTimeout(300);
    }
    
    for (let i = 0; i < 2; i++) {
      await flashcard.click();
      await page.waitForTimeout(700);
      await page.getByRole('button', { name: /I got it right/i }).click();
      await page.waitForTimeout(300);
    }
    
    // Check completion screen shows correct counts
    await expect(page.locator('.stat-value.incorrect')).toContainText('2');
    await expect(page.locator('.stat-value.correct')).toContainText('2');
  });

  test('should have back to home button in completion screen', async ({ page }) => {
    const flashcard = page.locator('.flashcard');
    
    // Complete all cards quickly
    for (let i = 0; i < 4; i++) {
      await flashcard.click();
      await page.waitForTimeout(700);
      await page.getByRole('button', { name: /I got it right/i }).click();
      await page.waitForTimeout(300);
    }
    
    // Check back button exists
    const backButton = page.getByRole('button', { name: /Back to Home/i });
    await expect(backButton).toBeVisible();
    
    // Click and verify navigation
    await backButton.click();
    await expect(page).toHaveURL('/');
  });

  test('should allow restarting study session', async ({ page }) => {
    const flashcard = page.locator('.flashcard');
    
    // Complete all cards
    for (let i = 0; i < 4; i++) {
      await flashcard.click();
      await page.waitForTimeout(700);
      await page.getByRole('button', { name: /I got it right/i }).click();
      await page.waitForTimeout(300);
    }
    
    // Click restart button
    await page.getByRole('button', { name: /Study Again/i }).click();
    
    // Should be back to first card
    await expect(page.locator('.progress-text')).toContainText('Card 1 of 4');
    await expect(page.locator('.flashcard-label')).toContainText('Spanish');
  });
});

