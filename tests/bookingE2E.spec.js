/**
 * Booking.com End-to-End Automation Test
 * Scenario: Search hotel -> Apply filters -> Sort -> View hotel details
 */

import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
import { SearchResultsPage } from '../pages/SearchResultsPage.js';
import { HotelDetailsPage } from '../pages/HotelDetailsPage.js';
import { Logger } from '../utils/logger.js';
import { testData } from '../utils/testData.js';

test.describe('Booking.com Hotel Search and Details - End to End', () => {
  let homePage;
  let searchResultsPage;
  let hotelDetailsPage;

  test.beforeEach(async ({ page }) => {
    // Initialize page objects
    homePage = new HomePage(page);
    searchResultsPage = new SearchResultsPage(page);
    hotelDetailsPage = new HotelDetailsPage(page);

    Logger.info('========================================');
    Logger.info('Test Setup Complete - Page Objects Initialized');
    Logger.info('========================================');
  });

  test('E2E: Complete Hotel Search and Booking Details Flow', async ({ page }) => {
    Logger.info('STARTING: Booking.com End-to-End Test');
    Logger.info('Test Data:', testData.booking);

    // Step 1: Launch browser and navigate to Booking.com
    Logger.info('STEP 1: Launching browser and navigating to Booking.com');
    await homePage.gotoBookingHome();
    await homePage.verifyHomepageLoaded();

    // Step 2: Verify homepage loaded
    Logger.info('STEP 2: Verifying Booking.com homepage');
    await homePage.verifyPageTitleContainsBooking();

    // Step 3: Search for hotel destination "Bangalore"
    Logger.info('STEP 3: Searching for destination "Bangalore"');
    await homePage.searchDestination(testData.booking.searchLocation);

    // Step 4: Select check-in and check-out dates
    Logger.info('STEP 4: Selecting check-in and check-out dates');
    const checkInDay = testData.booking.checkInDate.split('-')[2];
    const checkOutDay = testData.booking.checkOutDate.split('-')[2];

    await homePage.selectCheckInDate(checkInDay);
    await homePage.selectCheckOutDate(checkOutDay);

    // Step 5: Select 2 adults and 1 room
    Logger.info('STEP 5: Selecting guests - 2 adults, 1 room');
    await homePage.setGuestDetails(testData.booking.adults, testData.booking.rooms);

    // Step 6: Click Search
    Logger.info('STEP 6: Clicking Search button');
    await homePage.clickSearch();

    // Step 7: Apply price filter
    Logger.info('STEP 7: Applying price filter with max price: ' + testData.booking.priceFilterMax);
    await searchResultsPage.waitForSearchResults();
    await searchResultsPage.verifySearchResultsDisplayed();
    await searchResultsPage.applyPriceFilter(testData.booking.priceFilterMax);

    // Step 8: Sort by Lowest Price
    Logger.info('STEP 8: Sorting results by lowest price');
    await searchResultsPage.sortByLowestPrice();

    // Step 9: Open first hotel from search results
    Logger.info('STEP 9: Opening first hotel from search results');
    const hotelCount = await searchResultsPage.getHotelCardsCount();
    expect(hotelCount).toBeGreaterThan(0);

    const firstHotelDetails = await searchResultsPage.getHotelDetails(0);
    Logger.info('First hotel details:', firstHotelDetails);

    await searchResultsPage.clickHotelCard(0);

    // Step 10: Verify hotel name, rating, and price are displayed
    Logger.info('STEP 10: Verifying hotel details on hotel page');
    await hotelDetailsPage.waitForHotelDetailsLoad();

    // Get hotel details from details page
    const hotelName = await hotelDetailsPage.getHotelName();
    const hotelRating = await hotelDetailsPage.getHotelRating();
    const hotelPrice = await hotelDetailsPage.getHotelPrice();

    Logger.info('Hotel Details Retrieved:');
    Logger.info(`  Name: ${hotelName}`);
    Logger.info(`  Rating: ${hotelRating}`);
    Logger.info(`  Price: ${hotelPrice}`);

    // Verify all details are present
    await hotelDetailsPage.verifyHotelNameDisplayed();
    await hotelDetailsPage.verifyHotelRatingDisplayed();
    await hotelDetailsPage.verifyHotelPriceDisplayed();

    // Step 11: Capture screenshot
    Logger.info('STEP 11: Capturing screenshot of hotel details');
    await hotelDetailsPage.captureHotelDetailsScreenshot('booking-hotel-details');

    // Verify all critical information is present
    Logger.info('STEP 12: Final verification of all critical information');
    const summary = await hotelDetailsPage.verifyAllCriticalInformation();

    Logger.info('========================================');
    Logger.info('FINAL RESULTS:');
    Logger.info(`Hotel Name: ${summary.name}`);
    Logger.info(`Rating: ${summary.rating}`);
    Logger.info(`Price: ${summary.price}`);
    Logger.info(`URL: ${summary.url}`);
    Logger.info('========================================');

    // Step 12: Generate HTML report (Playwright does this automatically)
    Logger.info('STEP 12: HTML report will be generated automatically by Playwright');
    Logger.info('Report location: ./playwright-report');

    Logger.info('========================================');
    Logger.info('TEST COMPLETED SUCCESSFULLY ✓');
    Logger.info('========================================');
  });

  test('E2E: Alternative - Search and Verify Multiple Hotels', async ({ page }) => {
    Logger.info('STARTING: Alternative Test - Search and Multiple Hotel Verification');

    // Navigate to homepage
    await homePage.gotoBookingHome();
    await homePage.verifyHomepageLoaded();

    // Perform search
    await homePage.performHotelSearch({
      destination: testData.booking.searchLocation,
      checkInDate: testData.booking.checkInDate,
      checkOutDate: testData.booking.checkOutDate,
      adults: testData.booking.adults,
      rooms: testData.booking.rooms,
    });

    // Wait for results
    await searchResultsPage.waitForSearchResults();
    await searchResultsPage.verifySearchResultsDisplayed();

    // Get all visible hotels
    const hotels = await searchResultsPage.getAllHotels();
    Logger.info(`Found ${hotels.length} hotels on current page`);

    // Log first 3 hotels
    for (let i = 0; i < Math.min(3, hotels.length); i++) {
      Logger.info(`Hotel ${i + 1}: ${hotels[i].name} - Rating: ${hotels[i].rating} - Price: ${hotels[i].price}`);
    }

    // Verify at least one hotel is displayed
    expect(hotels.length).toBeGreaterThan(0);

    // Click on first hotel and verify details
    if (hotels.length > 0) {
      await searchResultsPage.clickHotelCard(0);
      await hotelDetailsPage.waitForHotelDetailsLoad();
      await hotelDetailsPage.verifyHotelDetails();
      await hotelDetailsPage.captureHotelDetailsScreenshot('alternative-hotel-details');
    }

    Logger.info('Alternative test completed successfully ✓');
  });

  test('E2E: Search with Filter and Sort Verification', async ({ page }) => {
    Logger.info('STARTING: Test with Filter and Sort Verification');

    // Navigate and search
    await homePage.gotoBookingHome();
    await homePage.searchDestination(testData.booking.searchLocation);
    await homePage.selectCheckInDate(testData.booking.checkInDate.split('-')[2]);
    await homePage.selectCheckOutDate(testData.booking.checkOutDate.split('-')[2]);
    await homePage.setGuestDetails(testData.booking.adults, testData.booking.rooms);
    await homePage.clickSearch();

    // Wait for results
    await searchResultsPage.waitForSearchResults();
    const initialCount = await searchResultsPage.getHotelCardsCount();
    Logger.info(`Initial results count: ${initialCount}`);

    // Apply filter
    Logger.info('Applying price filter...');
    await searchResultsPage.applyPriceFilter(testData.booking.priceFilterMax);

    const filteredCount = await searchResultsPage.getHotelCardsCount();
    Logger.info(`Filtered results count: ${filteredCount}`);

    // Verify filter was applied
    expect(filteredCount).toBeGreaterThan(0);
    expect(filteredCount).toBeLessThanOrEqual(initialCount);

    // Sort results
    Logger.info('Sorting by lowest price...');
    await searchResultsPage.sortByLowestPrice();

    const sortedCount = await searchResultsPage.getHotelCardsCount();
    Logger.info(`Results count after sorting: ${sortedCount}`);

    // Verify results are displayed
    await searchResultsPage.verifySearchResultsDisplayed();

    // Capture screenshot
    await searchResultsPage.captureSearchResultsScreenshot('filtered-sorted-results');

    Logger.info('Filter and sort test completed successfully ✓');
  });
});
