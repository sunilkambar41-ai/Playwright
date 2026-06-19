/**
 * Booking.com HomePage Page Object
 * Contains selectors and methods for homepage interactions
 */

import { BasePage } from './BasePage.js';
import { expect } from '@playwright/test';

export class HomePage extends BasePage {
  // Locators for Booking.com homepage
  get searchInput() {
    return this.page.locator('input[placeholder*="Where"]').first();
  }

  get destinationSuggestion() {
    return this.page.locator('[role="option"]').first();
  }

  get checkInButton() {
    return this.page.locator('[data-testid="searchbox-checkin"]');
  }

  get checkOutButton() {
    return this.page.locator('[data-testid="searchbox-checkout"]');
  }

  get guestButton() {
    return this.page.locator('[data-testid="searchbox-guests"]');
  }

  get adultsInput() {
    return this.page.locator('input[aria-label*="Adult"]').first();
  }

  get roomsInput() {
    return this.page.locator('input[aria-label*="room"]').first();
  }

  get roomsCountInput() {
    return this.page.locator('input[aria-label*="Room"]').first();
  }

  get searchButton() {
    return this.page.locator('button[type="submit"]').filter({ hasText: /Search|Find|Go/ }).first();
  }

  get dateCalendar() {
    return this.page.locator('[role="dialog"]').first();
  }

  get nextMonthButton() {
    return this.page.locator('button[aria-label*="next"]').first();
  }

  get dateOption(date) {
    return this.page.locator(`text="${date}"`);
  }

  get doneButton() {
    return this.page.locator('button:has-text("Done")').first();
  }

  get pageHeading() {
    return this.page.locator('h1').first();
  }

  /**
   * Navigate to Booking.com homepage
   */
  async gotoBookingHome() {
    this.logger.info('Navigating to Booking.com...');
    await this.navigateTo('https://www.booking.com');
    await this.waitForPageLoad();
    this.logger.info('Booking.com homepage loaded');
  }

  /**
   * Verify homepage is loaded
   */
  async verifyHomepageLoaded() {
    this.logger.info('Verifying Booking.com homepage is loaded...');
    await this.waitForPageLoad();

    const isSearchVisible = await this.isElementVisible('input[placeholder*="Where"]');
    expect(isSearchVisible).toBe(true);

    this.logger.info('Booking.com homepage verified');
  }

  /**
   * Search for a destination
   * @param {string} destination - Destination name (e.g., "Bangalore")
   */
  async searchDestination(destination) {
    this.logger.info(`Searching for destination: ${destination}`);

    // Click on search input
    await this.searchInput.click();
    await this.helper.wait(300);

    // Clear any existing text
    await this.searchInput.fill('');
    await this.helper.wait(200);

    // Type destination
    await this.searchInput.type(destination, { delay: 50 });
    this.logger.debug(`Typed destination: ${destination}`);

    // Wait for suggestions to appear
    await this.helper.wait(500);

    // Click on first suggestion
    const suggestion = this.page.locator('[role="option"]').first();
    if (await suggestion.count() > 0) {
      await suggestion.click();
      this.logger.info('Selected destination from suggestions');
    } else {
      // If no suggestion, press Enter
      await this.searchInput.press('Enter');
      this.logger.info('No suggestion found, pressed Enter');
    }

    await this.helper.wait(500);
  }

  /**
   * Select check-in date
   * @param {string} date - Date in format "DD"
   */
  async selectCheckInDate(date) {
    this.logger.info(`Selecting check-in date: ${date}`);

    // Click check-in button
    await this.checkInButton.click();
    await this.helper.wait(500);

    // Click on the date
    const dateElement = this.page.locator(`//td[@data-date]//span[text()='${date}']`).first();
    if (await dateElement.count() > 0) {
      await dateElement.click();
      this.logger.info(`Check-in date selected: ${date}`);
    } else {
      // Try alternative selector
      const altDate = this.page.locator(`button:has-text("${date}")`).filter({ hasText: /^[0-9]{1,2}$/ }).first();
      if (await altDate.count() > 0) {
        await altDate.click();
        this.logger.info(`Check-in date selected: ${date}`);
      }
    }

    await this.helper.wait(300);
  }

  /**
   * Select check-out date
   * @param {string} date - Date in format "DD"
   */
  async selectCheckOutDate(date) {
    this.logger.info(`Selecting check-out date: ${date}`);

    // Check-out button might auto-open or need click
    const checkOutBtn = this.checkOutButton;
    if (await checkOutBtn.count() > 0) {
      await checkOutBtn.click();
      await this.helper.wait(500);
    }

    // Click on the date
    const dateElement = this.page.locator(`//td[@data-date]//span[text()='${date}']`).last();
    if (await dateElement.count() > 0) {
      await dateElement.click();
      this.logger.info(`Check-out date selected: ${date}`);
    } else {
      // Try alternative selector
      const buttons = await this.page.locator(`button:has-text("${date}")`).all();
      if (buttons.length > 0) {
        await buttons[buttons.length - 1].click();
        this.logger.info(`Check-out date selected: ${date}`);
      }
    }

    await this.helper.wait(300);
  }

  /**
   * Set number of adults and rooms
   * @param {number} adults - Number of adults
   * @param {number} rooms - Number of rooms
   */
  async setGuestDetails(adults, rooms) {
    this.logger.info(`Setting guest details: ${adults} adults, ${rooms} room(s)`);

    // Click guest button
    await this.guestButton.click();
    await this.helper.wait(500);

    // Set adults
    const adultInput = this.adultsInput;
    if (await adultInput.count() > 0) {
      await adultInput.fill(adults.toString());
      this.logger.debug(`Set adults: ${adults}`);
    }

    // Set rooms
    const roomInput = this.roomsCountInput || this.roomsInput;
    if (await roomInput.count() > 0) {
      await roomInput.fill(rooms.toString());
      this.logger.debug(`Set rooms: ${rooms}`);
    }

    // Click Done button
    const done = this.doneButton;
    if (await done.count() > 0) {
      await done.click();
      this.logger.info('Guest details confirmed');
    }

    await this.helper.wait(300);
  }

  /**
   * Click search button to perform search
   */
  async clickSearch() {
    this.logger.info('Clicking search button...');

    const searchBtn = this.searchButton;
    if (await searchBtn.count() > 0) {
      await searchBtn.click();
      this.logger.info('Search button clicked');

      // Wait for search results page to load
      await this.helper.wait(2000);
      await this.page.waitForNavigation({ waitUntil: 'domcontentloaded' }).catch(() => {
        this.logger.warn('Navigation timeout - results might be loading dynamically');
      });
    } else {
      this.logger.warn('Search button not found');
    }
  }

  /**
   * Complete hotel search with all parameters
   * @param {Object} searchParams - Search parameters
   */
  async performHotelSearch(searchParams) {
    const { destination, checkInDate, checkOutDate, adults, rooms } = searchParams;

    this.logger.info('Starting hotel search with parameters:', searchParams);

    // Search destination
    await this.searchDestination(destination);

    // Select dates
    const checkInDay = checkInDate.split('-')[2];
    const checkOutDay = checkOutDate.split('-')[2];

    await this.selectCheckInDate(checkInDay);
    await this.selectCheckOutDate(checkOutDay);

    // Set guests
    await this.setGuestDetails(adults, rooms);

    // Perform search
    await this.clickSearch();

    this.logger.info('Hotel search completed');
  }

  /**
   * Get page title
   * @returns {Promise<string>} Page title
   */
  async getBookingPageTitle() {
    return await this.getPageTitle();
  }

  /**
   * Verify page title contains "Booking"
   */
  async verifyPageTitleContainsBooking() {
    this.logger.info('Verifying page title contains "Booking"...');

    const title = await this.getPageTitle();
    expect(title.toLowerCase()).toContain('booking');

    this.logger.info(`Page title verified: ${title}`);
  }

  /**
   * Take screenshot of homepage
   */
  async captureHomepageScreenshot() {
    const timestamp = new Date().getTime();
    await this.takeScreenshot(`homepage-${timestamp}`);
    this.logger.info('Homepage screenshot captured');
  }

  /**
   * Complete homepage verification
   */
  async verifyHomepageComplete() {
    this.logger.info('Starting complete homepage verification...');

    await this.verifyHomepageLoaded();
    await this.verifyPageTitleContainsBooking();

    this.logger.info('Homepage verification completed successfully');
  }
}

