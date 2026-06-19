/**
 * Base Page class for all page objects
 * Contains common functionality and locator management
 */

import { expect } from '@playwright/test';
import { Logger } from '../utils/logger.js';
import { Helper } from '../utils/helpers.js';

export class BasePage {
  /**
   * Initialize the base page with Playwright page object
   * @param {Page} page - Playwright page object
   */
  constructor(page) {
    this.page = page;
    this.logger = Logger;
    this.helper = Helper;
  }

  /**
   * Navigate to a specific URL
   * @param {string} url - URL to navigate to
   */
  async navigateTo(url) {
    this.logger.info(`Navigating to: ${url}`);
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
  }

  /**
   * Wait for page to load completely
   */
  async waitForPageLoad() {
    this.logger.info('Waiting for page to load...');
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Get page title
   * @returns {Promise<string>} Page title
   */
  async getPageTitle() {
    const title = await this.page.title();
    this.logger.debug(`Page title: ${title}`);
    return title;
  }

  /**
   * Get page URL
   * @returns {Promise<string>} Current page URL
   */
  async getCurrentUrl() {
    const url = this.page.url();
    this.logger.debug(`Current URL: ${url}`);
    return url;
  }

  /**
   * Take a screenshot
   * @param {string} filename - Screenshot filename
   */
  async takeScreenshot(filename) {
    const screenshotPath = `./screenshots/${filename}.png`;
    await this.page.screenshot({ path: screenshotPath });
    this.logger.info(`Screenshot captured: ${screenshotPath}`);
  }

  /**
   * Wait for element to be visible
   * @param {string} selector - Element selector
   * @param {number} timeout - Timeout in milliseconds
   */
  async waitForElement(selector, timeout = 10000) {
    this.logger.debug(`Waiting for element: ${selector}`);
    await this.page.waitForSelector(selector, { timeout });
  }

  /**
   * Click on element
   * @param {string} selector - Element selector
   */
  async click(selector) {
    this.logger.debug(`Clicking on element: ${selector}`);
    await this.page.click(selector);
  }

  /**
   * Fill input field
   * @param {string} selector - Input selector
   * @param {string} text - Text to fill
   */
  async fillInput(selector, text) {
    this.logger.debug(`Filling input: ${selector} with text: ${text}`);
    await this.page.fill(selector, text);
  }

  /**
   * Get element text
   * @param {string} selector - Element selector
   * @returns {Promise<string>} Element text
   */
  async getText(selector) {
    const text = await this.page.textContent(selector);
    this.logger.debug(`Element text: ${text}`);
    return text;
  }

  /**
   * Check if element is visible
   * @param {string} selector - Element selector
   * @returns {Promise<boolean>} True if visible
   */
  async isElementVisible(selector) {
    try {
      await this.page.waitForSelector(selector, { timeout: 5000 });
      return true;
    } catch (e) {
      return false;
    }
  }

  /**
   * Verify element exists on page
   * @param {string} selector - Element selector
   */
  async verifyElementExists(selector) {
    this.logger.info(`Verifying element exists: ${selector}`);
    const element = await this.page.locator(selector).count();
    expect(element).toBeGreaterThan(0);
  }

  /**
   * Wait and close any popups or overlays
   */
  async closePopups() {
    try {
      const popupSelectors = [
        '[role="dialog"]',
        '.modal',
        '.popup',
        '[aria-modal="true"]'
      ];

      for (const selector of popupSelectors) {
        const elements = await this.page.locator(selector).count();
        if (elements > 0) {
          this.logger.info(`Closing popup: ${selector}`);
          await this.page.click(selector, { force: true });
          await this.helper.wait(1000);
        }
      }
    } catch (e) {
      this.logger.warn('No popups found to close');
    }
  }

  /**
   * Reload page
   */
  async reloadPage() {
    this.logger.info('Reloading page');
    await this.page.reload();
  }

  /**
   * Close page
   */
  async closePage() {
    this.logger.info('Closing page');
    await this.page.close();
  }
}
