/**
 * Test Data Management
 * Contains all test data used across the automation framework
 */

export const testData = {
  // Booking.com specific test data
  booking: {
    url: 'https://www.booking.com',
    searchLocation: 'Bangalore',
    checkInDate: '2025-08-15', // Format: YYYY-MM-DD
    checkOutDate: '2025-08-20',
    adults: 2,
    rooms: 1,
    priceFilterMax: 8000,
    expectedHotelName: 'Hotel', // Part of the hotel name that should be visible
  },

  // Locators for Booking.com
  locators: {
    // Search Bar
    searchInput: '[data-testid="header-search-input"]',
    searchDestination: 'input[placeholder*="Where"]',

    // Date Picker
    checkInDateInput: '[name="ss_arrival"]',
    checkOutDateInput: '[name="ss_departure"]',
    dateCalendarMonth: '[class*="bui-calendar__header--title"]',
    nextMonthButton: 'button[aria-label*="next"]',
    prevMonthButton: 'button[aria-label*="previous"]',
    dateOption: 'td[data-date]',

    // Guest Selection
    guestDropdown: 'button[data-testid="header-search-guests"]',
    adultsInput: 'input[aria-label*="Adult"]',
    roomsInput: 'input[aria-label*="room"]',
    doneButton: 'button:has-text("Done")',

    // Search Button
    searchButton: 'button[type="submit"]',

    // Filters
    priceFilterSlider: '.filterprice [role="slider"]',
    filterButton: 'button:has-text("Price")',
    applyFilterButton: 'button:has-text("Apply")',

    // Sorting
    sortDropdown: '[data-testid="sorter"]',
    sortByPrice: 'button:has-text("Price (lowest first")',

    // Search Results
    hotelCard: '[data-testid="property-card"]',
    hotelName: '[data-testid="title"]',
    hotelRating: '[aria-label*="rating"]',
    hotelPrice: '[data-testid="price"]',

    // Hotel Details
    hotelPageTitle: 'h1[data-testid*="title"]',
    hotelPageRating: '[data-testid*="rating"]',
    hotelPagePrice: '[data-testid*="price"]',
    reviewScore: '[data-testid="review-score-badge"]',
  },

  // Test timeouts
  timeouts: {
    short: 5000,
    medium: 10000,
    long: 20000,
    navigation: 30000,
  },

  // Expected strings/patterns
  expectations: {
    pageTitle: 'Booking.com',
    hotelNameMinLength: 3,
    ratingMinValue: 1,
    ratingMaxValue: 10,
  },
};

/**
 * Get test data value with optional path
 * @param {string} path - Dot notation path to the data (e.g., 'booking.url')
 * @returns {*} The requested value
 */
export function getTestData(path) {
  const keys = path.split('.');
  let value = testData;

  for (const key of keys) {
    if (value && typeof value === 'object' && key in value) {
      value = value[key];
    } else {
      return undefined;
    }
  }

  return value;
}
