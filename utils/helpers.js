/**
 * Helper utility containing reusable helper functions
 * Used across tests for common operations
 */

export class Helper {
  /**
   * Wait for a specified duration in milliseconds
   * @param {number} ms - Duration to wait in milliseconds
   */
  static async wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Get current timestamp in readable format
   * @returns {string} Formatted timestamp
   */
  static getTimestamp() {
    const date = new Date();
    return date.toISOString().replace(/[:.]/g, '-').split('T')[0] +
      '_' + date.getTime();
  }

  /**
   * Generate a unique test ID
   * @returns {string} Unique ID
   */
  static generateUniqueId() {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Check if URL is valid
   * @param {string} url - URL to validate
   * @returns {boolean} True if valid URL
   */
  static isValidUrl(url) {
    try {
      new URL(url);
      return true;
    } catch (e) {
      return false;
    }
  }

  /**
   * Wait for element with retry logic
   * @param {Page} page - Playwright page object
   * @param {string} selector - Element selector
   * @param {number} maxRetries - Maximum retry attempts
   * @returns {Promise<boolean>} True if element found
   */
  static async waitForElementWithRetry(page, selector, maxRetries = 3) {
    for (let i = 0; i < maxRetries; i++) {
      try {
        await page.waitForSelector(selector, { timeout: 5000 });
        return true;
      } catch (e) {
        if (i === maxRetries - 1) return false;
        await this.wait(1000);
      }
    }
    return false;
  }
}
