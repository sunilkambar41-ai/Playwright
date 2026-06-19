/**
 * Playwright Test Fixtures
 * Custom fixtures for page objects and common test setup
 */

import { test as base } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';

/**
 * Create custom test fixture with HomePage instance
 */
export const test = base.extend({
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await use(homePage);
  },
});

export { expect } from '@playwright/test';
