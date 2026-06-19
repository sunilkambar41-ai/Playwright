/**
 * Booking.com Hotel Details Page Object
 * Contains selectors and methods for hotel details page interactions
 */

import { BasePage } from './BasePage.js';
import { expect } from '@playwright/test';

export class HotelDetailsPage extends BasePage {
  // Locators for hotel details page
  get hotelName() {
    return this.page.locator('h1[data-testid*="title"]').first();
  }

  get hotelRating() {
    return this.page.locator('[data-testid="review-score-badge"]');
  }

  get hotelRatingValue() {
    return this.page.locator('[aria-label*="rating"]').first();
  }

  get reviewScore() {
    return this.page.locator('[data-testid*="score"]').first();
  }

  get priceSection() {
    return this.page.locator('[data-testid*="price"]').first();
  }

  get bookNowButton() {
    return this.page.locator('button:has-text("Book now")').first();
  }

  get reserveButton() {
    return this.page.locator('button:has-text("Reserve")').first();
  }

  get selectRoomButton() {
    return this.page.locator('button:has-text("Select")').first();
  }

  get hotelDescription() {
    return this.page.locator('[data-testid*="description"]').first();
  }

  get roomsList() {
    return this.page.locator('[data-testid="room-type"]');
  }

  get amenitiesList() {
    return this.page.locator('[data-testid*="amenity"]');
  }

  get photosGallery() {
    return this.page.locator('[data-testid*="photo"]');
  }

  get locationMap() {
    return this.page.locator('[data-testid*="map"]');
  }

  get reviewsSection() {
    return this.page.locator('[data-testid="reviews"]').first();
  }

  /**
   * Wait for hotel details page to load
   */
  async waitForHotelDetailsLoad() {
    this.logger.info('Waiting for hotel details page to load...');
    await this.waitForPageLoad();

    // Wait for key elements to be visible
    try {
      await this.page.waitForSelector('h1', { timeout: 15000 });
      this.logger.info('Hotel details page loaded successfully');
    } catch (e) {
      this.logger.warn('Hotel details page took longer than expected to load');
    }
  }

  /**
   * Get hotel name
   * @returns {Promise<string>} Hotel name
   */
  async getHotelName() {
    const name = await this.hotelName.textContent();
    const cleanName = name?.trim() || '';
    this.logger.info(`Hotel name: ${cleanName}`);
    return cleanName;
  }

  /**
   * Get hotel rating/review score
   * @returns {Promise<string>} Hotel rating
   */
  async getHotelRating() {
    let rating = '';

    // Try getting from review score badge first
    const badgeText = await this.reviewScore.textContent();
    if (badgeText) {
      rating = badgeText.trim();
    }

    // Fallback to rating value
    if (!rating) {
      const ratingText = await this.hotelRatingValue.textContent();
      if (ratingText) {
        rating = ratingText.trim();
      }
    }

    this.logger.info(`Hotel rating: ${rating}`);
    return rating;
  }

  /**
   * Get hotel price information
   * @returns {Promise<string>} Hotel price
   */
  async getHotelPrice() {
    const price = await this.priceSection.textContent();
    const cleanPrice = price?.trim() || '';
    this.logger.info(`Hotel price: ${cleanPrice}`);
    return cleanPrice;
  }

  /**
   * Verify hotel name is displayed
   * @param {string} expectedName - Expected partial hotel name
   */
  async verifyHotelNameDisplayed(expectedName = '') {
    this.logger.info('Verifying hotel name is displayed...');

    const hotelName = await this.getHotelName();

    expect(hotelName).toBeTruthy();
    expect(hotelName.length).toBeGreaterThan(0);

    if (expectedName) {
      expect(hotelName.toLowerCase()).toContain(expectedName.toLowerCase());
      this.logger.info(`Hotel name verified: contains "${expectedName}"`);
    } else {
      this.logger.info(`Hotel name verified: ${hotelName}`);
    }
  }

  /**
   * Verify hotel rating is displayed
   */
  async verifyHotelRatingDisplayed() {
    this.logger.info('Verifying hotel rating is displayed...');

    const rating = await this.getHotelRating();

    expect(rating).toBeTruthy();
    expect(rating.length).toBeGreaterThan(0);

    // Try to extract numeric value
    const numericValue = parseFloat(rating.replace(/[^0-9.]/g, ''));
    if (!isNaN(numericValue)) {
      expect(numericValue).toBeGreaterThan(0);
      expect(numericValue).toBeLessThanOrEqual(10);
      this.logger.info(`Hotel rating verified: ${numericValue}/10`);
    } else {
      this.logger.info(`Hotel rating verified: ${rating}`);
    }
  }

  /**
   * Verify hotel price is displayed
   */
  async verifyHotelPriceDisplayed() {
    this.logger.info('Verifying hotel price is displayed...');

    const price = await this.getHotelPrice();

    expect(price).toBeTruthy();
    expect(price.length).toBeGreaterThan(0);

    // Verify price contains a number
    expect(/[0-9]/.test(price)).toBe(true);

    this.logger.info(`Hotel price verified: ${price}`);
  }

  /**
   * Complete hotel details verification
   * @param {Object} expectedDetails - Expected hotel details
   */
  async verifyHotelDetails(expectedDetails = {}) {
    this.logger.info('Starting complete hotel details verification...');

    // Verify all key information is displayed
    await this.verifyHotelNameDisplayed(expectedDetails.name || '');
    await this.verifyHotelRatingDisplayed();
    await this.verifyHotelPriceDisplayed();

    this.logger.info('Complete hotel details verification passed');
  }

  /**
   * Get hotel summary information
   * @returns {Promise<Object>} Hotel summary object
   */
  async getHotelSummary() {
    const name = await this.getHotelName();
    const rating = await this.getHotelRating();
    const price = await this.getHotelPrice();
    const url = this.page.url();

    const summary = {
      name,
      rating,
      price,
      url,
      pageTitle: await this.getPageTitle(),
    };

    this.logger.info('Hotel summary retrieved:', summary);
    return summary;
  }

  /**
   * Get number of rooms available
   * @returns {Promise<number>} Number of rooms
   */
  async getRoomsCount() {
    const count = await this.roomsList.count();
    this.logger.info(`Found ${count} room types`);
    return count;
  }

  /**
   * Get number of amenities
   * @returns {Promise<number>} Number of amenities
   */
  async getAmenitiesCount() {
    const count = await this.amenitiesList.count();
    this.logger.info(`Found ${count} amenities`);
    return count;
  }

  /**
   * Get number of photos
   * @returns {Promise<number>} Number of photos
   */
  async getPhotosCount() {
    const count = await this.photosGallery.count();
    this.logger.info(`Found ${count} photos`);
    return count;
  }

  /**
   * Scroll to room selection section
   */
  async scrollToRoomSelection() {
    this.logger.info('Scrolling to room selection section...');

    // Find the first room card and scroll to it
    const firstRoom = this.roomsList.first();
    if (await firstRoom.count() > 0) {
      await firstRoom.scrollIntoViewIfNeeded();
      await this.helper.wait(500);
      this.logger.info('Scrolled to room selection');
    }
  }

  /**
   * Scroll to reviews section
   */
  async scrollToReviews() {
    this.logger.info('Scrolling to reviews section...');

    if (await this.reviewsSection.count() > 0) {
      await this.reviewsSection.scrollIntoViewIfNeeded();
      await this.helper.wait(500);
      this.logger.info('Scrolled to reviews section');
    }
  }

  /**
   * Click book now button
   */
  async clickBookNow() {
    this.logger.info('Clicking "Book now" button...');

    if (await this.bookNowButton.count() > 0) {
      await this.bookNowButton.click();
      await this.helper.wait(500);
      this.logger.info('Clicked "Book now"');
    } else {
      this.logger.warn('"Book now" button not found');
    }
  }

  /**
   * Take screenshot of hotel details
   * @param {string} filename - Optional filename for screenshot
   */
  async captureHotelDetailsScreenshot(filename = 'hotel-details') {
    const timestamp = new Date().getTime();
    await this.takeScreenshot(`${filename}-${timestamp}`);
    this.logger.info(`Hotel details screenshot captured: ${filename}-${timestamp}`);
  }

  /**
   * Verify all critical information is on page
   */
  async verifyAllCriticalInformation() {
    this.logger.info('Verifying all critical information...');

    const summary = await this.getHotelSummary();

    expect(summary.name).toBeTruthy();
    expect(summary.rating).toBeTruthy();
    expect(summary.price).toBeTruthy();

    this.logger.info('All critical information verified');
    return summary;
  }
}
