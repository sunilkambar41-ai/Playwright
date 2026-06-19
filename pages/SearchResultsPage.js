/**
 * Booking.com Search Results Page Object
 * Contains selectors and methods for search results page interactions
 */

import { BasePage } from './BasePage.js';
import { expect } from '@playwright/test';

export class SearchResultsPage extends BasePage {
  // Locators for search results page
  get hotelCards() {
    return this.page.locator('[data-testid="property-card"]');
  }

  get filterButton() {
    return this.page.locator('button:has-text("Price")');
  }

  get filterInputMin() {
    return this.page.locator('input[placeholder*="Minimum"]');
  }

  get filterInputMax() {
    return this.page.locator('input[placeholder*="Maximum"]');
  }

  get applyFilterButton() {
    return this.page.locator('button:has-text("Apply")');
  }

  get sortDropdown() {
    return this.page.locator('[data-testid="sorter"]');
  }

  get sortOptions() {
    return this.page.locator('.bui-list--large .bui-list__item');
  }

  get noResultsMessage() {
    return this.page.locator('text=No properties found');
  }

  get resultsCount() {
    return this.page.locator('[data-testid="properties-count"]');
  }

  get loadingSpinner() {
    return this.page.locator('[data-testid="loading-spinner"]');
  }

  /**
   * Wait for search results to load
   */
  async waitForSearchResults() {
    this.logger.info('Waiting for search results to load...');
    await this.waitForPageLoad();

    // Wait for hotel cards to appear
    try {
      await this.page.waitForSelector('[data-testid="property-card"]', { timeout: 15000 });
      this.logger.info('Search results loaded successfully');
    } catch (e) {
      this.logger.warn('No search results found or page took too long to load');
    }
  }

  /**
   * Get number of hotel cards visible
   * @returns {Promise<number>} Number of hotel cards
   */
  async getHotelCardsCount() {
    const count = await this.hotelCards.count();
    this.logger.info(`Found ${count} hotel cards`);
    return count;
  }

  /**
   * Get first hotel card element
   * @returns {Promise<Locator>} First hotel card locator
   */
  async getFirstHotelCard() {
    const firstCard = this.hotelCards.first();
    this.logger.debug('Getting first hotel card');
    return firstCard;
  }

  /**
   * Get hotel details from a card
   * @param {number} index - Index of the hotel card
   * @returns {Promise<Object>} Hotel details object
   */
  async getHotelDetails(index = 0) {
    const card = this.hotelCards.nth(index);

    const name = await card.locator('[data-testid="title"]').textContent();
    const rating = await card.locator('[aria-label*="rating"]').textContent();
    const price = await card.locator('[data-testid="price-and-review-section"]')
      .locator('text=/[0-9,]+/').first().textContent();

    this.logger.info(`Hotel Details - Name: ${name}, Rating: ${rating}, Price: ${price}`);

    return {
      name: name?.trim() || '',
      rating: rating?.trim() || '',
      price: price?.trim() || '',
    };
  }

  /**
   * Click on hotel card by index
   * @param {number} index - Index of the hotel card
   */
  async clickHotelCard(index = 0) {
    const card = this.hotelCards.nth(index);
    this.logger.info(`Clicking on hotel card at index ${index}`);

    // Scroll into view before clicking
    await card.scrollIntoViewIfNeeded();
    await this.helper.wait(500);
    await card.click();

    // Wait for navigation to hotel details page
    await this.page.waitForNavigation({ waitUntil: 'domcontentloaded' });
    this.logger.info('Navigated to hotel details page');
  }

  /**
   * Apply price filter
   * @param {number} maxPrice - Maximum price value
   */
  async applyPriceFilter(maxPrice) {
    this.logger.info(`Applying price filter with max price: ${maxPrice}`);

    // Click filter button
    await this.filterButton.click();
    await this.helper.wait(500);

    // Find and fill the maximum price input
    const filterInputs = await this.page.locator('input[type="number"]').all();

    if (filterInputs.length > 0) {
      // Usually the second input is for max price
      await filterInputs[filterInputs.length - 1].fill(maxPrice.toString());
      this.logger.debug(`Set maximum price to ${maxPrice}`);
    }

    // Click apply button
    const applyBtn = this.page.locator('button:has-text("Apply")').first();
    await applyBtn.click();
    await this.helper.wait(1000);
    await this.waitForSearchResults();

    this.logger.info('Price filter applied successfully');
  }

  /**
   * Sort by lowest price
   */
  async sortByLowestPrice() {
    this.logger.info('Sorting results by lowest price...');

    // Click sort dropdown
    await this.sortDropdown.click();
    await this.helper.wait(500);

    // Look for "Price (lowest first)" option
    const sortOption = this.page.locator('div[role="option"]:has-text("Price (lowest first")').first();

    if (await sortOption.count() > 0) {
      await sortOption.click();
      this.logger.info('Selected "Price (lowest first)" sort option');
    } else {
      // Try alternative selector
      const priceOption = this.page.locator('button:has-text("Price")');
      if (await priceOption.count() > 0) {
        await priceOption.first().click();
      }
    }

    await this.helper.wait(1000);
    await this.waitForSearchResults();
    this.logger.info('Results sorted by lowest price');
  }

  /**
   * Verify search results are displayed
   */
  async verifySearchResultsDisplayed() {
    this.logger.info('Verifying search results are displayed...');

    const cardsCount = await this.getHotelCardsCount();
    expect(cardsCount).toBeGreaterThan(0);

    this.logger.info('Search results verified - ' + cardsCount + ' hotels found');
  }

  /**
   * Verify first hotel details
   * @param {Object} expectedDetails - Expected hotel details
   */
  async verifyFirstHotelDetails(expectedDetails = {}) {
    this.logger.info('Verifying first hotel details...');

    const details = await this.getHotelDetails(0);

    if (expectedDetails.name) {
      expect(details.name).toContain(expectedDetails.name);
    }

    // Verify data is not empty
    expect(details.name).toBeTruthy();
    expect(details.price).toBeTruthy();

    this.logger.info('First hotel details verified successfully');
    return details;
  }

  /**
   * Get all visible hotels on current page
   * @returns {Promise<Array>} Array of hotel details
   */
  async getAllHotels() {
    const hotelsCount = await this.getHotelCardsCount();
    const hotels = [];

    for (let i = 0; i < hotelsCount; i++) {
      const details = await this.getHotelDetails(i);
      if (details.name) {
        hotels.push(details);
      }
    }

    this.logger.info(`Retrieved details for ${hotels.length} hotels`);
    return hotels;
  }

  /**
   * Search for a specific hotel by name
   * @param {string} hotelName - Name of the hotel to find
   * @returns {Promise<number>} Index of the hotel, or -1 if not found
   */
  async findHotelByName(hotelName) {
    this.logger.info(`Searching for hotel: ${hotelName}`);

    const hotels = await this.getAllHotels();
    const index = hotels.findIndex(h => h.name.toLowerCase().includes(hotelName.toLowerCase()));

    if (index !== -1) {
      this.logger.info(`Found hotel at index ${index}`);
    } else {
      this.logger.warn(`Hotel "${hotelName}" not found in current results`);
    }

    return index;
  }

  /**
   * Clear all filters and reload results
   */
  async clearAllFilters() {
    this.logger.info('Clearing all filters...');

    const clearButton = this.page.locator('button:has-text("Clear all")');
    if (await clearButton.count() > 0) {
      await clearButton.click();
      await this.helper.wait(1000);
      await this.waitForSearchResults();
      this.logger.info('Filters cleared successfully');
    }
  }

  /**
   * Take screenshot of search results
   * @param {string} filename - Optional filename for screenshot
   */
  async captureSearchResultsScreenshot(filename = 'search-results') {
    const timestamp = new Date().getTime();
    await this.takeScreenshot(`${filename}-${timestamp}`);
    this.logger.info(`Search results screenshot captured: ${filename}-${timestamp}`);
  }
}
