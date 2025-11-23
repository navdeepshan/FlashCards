# E2E Tests with Playwright

This directory contains end-to-end tests for the Spanish Flashcards application using Playwright.

## Test Structure

- `home-page.spec.ts` - Tests for the home page navigation
- `category-selection.spec.ts` - Tests for category selection page
- `study-session.spec.ts` - Tests for the study session and flashcard interactions
- `stats-page.spec.ts` - Tests for the statistics page
- `full-study-flow.spec.ts` - Integration tests for complete user flows

## Running Tests

### Run all tests
```bash
npm run test:e2e
```

### Run tests in UI mode (interactive)
```bash
npm run test:e2e:ui
```

### Run tests in headed mode (see browser)
```bash
npm run test:e2e:headed
```

### Run tests in debug mode
```bash
npm run test:e2e:debug
```

### Run specific test file
```bash
npx playwright test e2e/home-page.spec.ts
```

### Run tests in specific browser
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

## Test Coverage

The tests cover:

1. **Home Page**
   - Page display and content
   - Navigation buttons visibility
   - Navigation to different pages

2. **Category Selection**
   - Category display
   - Mode badge display
   - Category selection and navigation
   - Back button functionality

3. **Study Session**
   - Progress tracking
   - Flashcard display (Spanish/English)
   - Card flipping functionality
   - Right/Wrong button display and interaction
   - Card navigation
   - Incorrect answer tracking
   - Completion screen
   - Statistics display

4. **Stats Page**
   - Page display
   - Placeholder content
   - Navigation

5. **Full Study Flow**
   - Complete end-to-end user journey
   - Multiple category testing

## Configuration

Tests are configured in `playwright.config.ts`:
- Base URL: `http://localhost:5173`
- Automatically starts dev server before tests
- Tests run in Chromium, Firefox, and WebKit
- Screenshots on failure
- Trace collection on retry

## Viewing Test Results

After running tests, view the HTML report:
```bash
npx playwright show-report
```

## Writing New Tests

When adding new features, create corresponding test files in the `e2e/` directory following the naming pattern: `feature-name.spec.ts`.

Example:
```typescript
import { test, expect } from '@playwright/test';

test.describe('Feature Name', () => {
  test('should do something', async ({ page }) => {
    await page.goto('/');
    // Your test code here
  });
});
```

