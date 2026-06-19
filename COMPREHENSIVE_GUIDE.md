# Playwright Booking.com Automation Framework

A comprehensive Playwright automation framework for testing Booking.com using the **Page Object Model (POM)** design pattern with JavaScript.

## 📋 Table of Contents

- [Overview](#overview)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running Tests](#running-tests)
- [Page Objects](#page-objects)
- [Test Data Management](#test-data-management)
- [Features](#features)
- [HTML Reports](#html-reports)
- [Troubleshooting](#troubleshooting)

## 🎯 Overview

This framework automates the following Booking.com end-to-end scenario:

1. **Launch Browser** - Open Booking.com
2. **Search Hotel** - Search for destination "Bangalore"
3. **Select Dates** - Choose check-in and check-out dates
4. **Guest Selection** - Select 2 adults and 1 room
5. **Search** - Click search to get results
6. **Apply Filter** - Filter hotels by price
7. **Sort Results** - Sort by lowest price
8. **View Details** - Click on first hotel
9. **Verify Information** - Confirm hotel name, rating, and price are displayed
10. **Capture Screenshot** - Take screenshots of key pages
11. **Generate Report** - HTML report auto-generated

## 📁 Project Structure

```
playwright-booking-automation/
├── pages/
│   ├── BasePage.js                 # Base class for all page objects
│   ├── HomePage.js                 # Booking.com homepage
│   ├── SearchResultsPage.js        # Search results page
│   └── HotelDetailsPage.js         # Hotel details page
├── tests/
│   ├── bookingE2E.spec.js          # Main E2E test scenarios
│   ├── test1.spec.js               # Additional test file
│   └── example.spec.js             # Example test
├── utils/
│   ├── config.js                   # Configuration management
│   ├── logger.js                   # Logging utility
│   ├── helpers.js                  # Helper functions
│   └── testData.js                 # Test data and locators
├── fixtures/                       # Test fixtures
├── screenshots/                    # Screenshots on failure
├── videos/                         # Video recordings
├── playwright-report/              # HTML reports
├── .env.example                    # Environment variables template
├── playwright.config.js            # Playwright configuration
├── package.json                    # Project dependencies
└── README.md                       # This file
```

## 📦 Prerequisites

- **Node.js** - v14 or higher
- **npm** - v6 or higher
- **Modern Browser** - Chrome, Firefox, or WebKit

## 🚀 Installation

### Step 1: Clone or Create Project

```bash
cd /Users/sunilkambar/Playwright\ automation
```

### Step 2: Install Dependencies

```bash
npm install
```

This installs:
- `@playwright/test` - Playwright testing library
- `dotenv` - Environment variable management

### Step 3: Install Playwright Browsers

```bash
npx playwright install chromium
# Optional: Install other browsers
npx playwright install firefox
npx playwright install webkit
```

### Step 4: Create Environment Configuration

```bash
# Copy example configuration
cp .env.example .env.local

# Edit with your settings (optional)
# nano .env.local
```

## ⚙️ Configuration

### Environment Variables (.env.local)

Key configuration options:

```env
# Application URL
BASE_URL=https://www.booking.com

# Browser Settings
BROWSER=chromium          # Options: chromium, firefox, webkit
HEADLESS=false            # Run in headless mode
SLOW_MOTION=0            # Add delay between actions (ms)
TIMEOUT=120000           # Test timeout (ms)

# Test Settings
RETRIES=0                # Retry failed tests
WORKERS=1                # Number of parallel workers
VIDEO=retain-on-failure  # Video recording
TRACE=on-first-retry     # Trace recording

# Feature Flags
TAKE_SCREENSHOTS=true    # Capture screenshots
RECORD_VIDEOS=true       # Record videos
DEBUG=false               # Enable debug mode
```

### Test Data (utils/testData.js)

Modify test data in `utils/testData.js`:

```javascript
export const testData = {
  booking: {
    searchLocation: 'Bangalore',      // Change destination
    checkInDate: '2025-08-15',        // Format: YYYY-MM-DD
    checkOutDate: '2025-08-20',
    adults: 2,
    rooms: 1,
    priceFilterMax: 8000,
  }
};
```

## 🧪 Running Tests

### Run All Tests

```bash
npm test
```

### Run Booking E2E Tests (Headed Mode)

```bash
npm run test:booking
```

### Run Specific Test File

```bash
npx playwright test tests/bookingE2E.spec.js
```

### Run Single Test Scenario

```bash
npx playwright test tests/bookingE2E.spec.js -g "E2E: Complete Hotel Search"
```

### Run with Different Browser

```bash
npm run test:chrome    # Chromium
npm run test:firefox   # Firefox
npm run test:webkit    # WebKit
```

### Debug Mode

```bash
npm run test:debug
```

This opens Playwright Inspector for step-by-step debugging.

### Headed Mode (See Browser)

```bash
npm run test:headed
```

### View HTML Report

```bash
npm run report
```

## 📄 Page Objects

### BasePage (pages/BasePage.js)

Base class with common methods:

```javascript
- navigateTo(url)           // Navigate to URL
- waitForPageLoad()         // Wait for page to load
- getPageTitle()            // Get page title
- click(selector)           // Click element
- fillInput(selector, text) // Fill input field
- getText(selector)         // Get element text
- isElementVisible(selector) // Check visibility
- takeScreenshot(filename)  // Capture screenshot
```

### HomePage (pages/HomePage.js)

Booking.com homepage interactions:

```javascript
- gotoBookingHome()              // Navigate to homepage
- searchDestination(destination) // Search for location
- selectCheckInDate(date)        // Select check-in date
- selectCheckOutDate(date)       // Select check-out date
- setGuestDetails(adults, rooms) // Set guests
- clickSearch()                  // Search hotels
- performHotelSearch(params)     // Complete search flow
```

### SearchResultsPage (pages/SearchResultsPage.js)

Search results page operations:

```javascript
- waitForSearchResults()       // Wait for results to load
- getHotelCardsCount()         // Count visible hotels
- getHotelDetails(index)       // Get hotel info
- clickHotelCard(index)        // Click hotel
- applyPriceFilter(maxPrice)   // Apply price filter
- sortByLowestPrice()          // Sort by price
- verifySearchResultsDisplayed() // Verify results
```

### HotelDetailsPage (pages/HotelDetailsPage.js)

Hotel details page verification:

```javascript
- waitForHotelDetailsLoad()    // Wait for page load
- getHotelName()               // Get hotel name
- getHotelRating()             // Get rating
- getHotelPrice()              // Get price
- verifyHotelNameDisplayed()   // Verify name
- verifyHotelRatingDisplayed() // Verify rating
- verifyHotelPriceDisplayed()  // Verify price
- getHotelSummary()            // Get all details
- captureHotelDetailsScreenshot() // Screenshot
```

## 📊 Test Data Management

### Test Data Structure (utils/testData.js)

```javascript
export const testData = {
  booking: {
    url: 'https://www.booking.com',
    searchLocation: 'Bangalore',
    checkInDate: '2025-08-15',
    checkOutDate: '2025-08-20',
    adults: 2,
    rooms: 1,
    priceFilterMax: 8000,
  },
  locators: {
    searchInput: 'input[placeholder*="Where"]',
    // ... more locators
  }
};
```

### Access Test Data

```javascript
import { testData, getTestData } from '../utils/testData.js';

// Direct access
console.log(testData.booking.searchLocation);

// Using getter function
console.log(getTestData('booking.searchLocation'));
```

## ✨ Features

### ✅ Page Object Model (POM)
- Centralized element locators
- Reusable methods
- Easy maintenance

### ✅ Comprehensive Logging
- Structured logging with timestamps
- DEBUG, INFO, WARN, ERROR levels
- Detailed action tracking

### ✅ Screenshot on Failure
- Automatic screenshots when tests fail
- Stored in `screenshots/` directory
- Linked in HTML reports

### ✅ Video Recording
- Records videos of test execution
- Retained only on failure (configurable)
- Stored in `videos/` directory

### ✅ Environment Configuration
- `.env` file support
- Environment-specific settings
- Sensitive data masking

### ✅ Test Data Management
- Centralized test data
- Locator management
- Easy to update and maintain

### ✅ HTML Reports
- Beautiful HTML test reports
- Screenshots and videos embedded
- Detailed test execution logs

### ✅ Multiple Test Scenarios
- Main E2E flow
- Alternative search flow
- Filter and sort verification

## 📈 HTML Reports

### Automatic Report Generation

Playwright automatically generates HTML reports after each test run.

### View Report

```bash
npm run report
```

### Report Contents

- Test execution timeline
- Passed/Failed/Skipped tests
- Screenshots and videos
- Detailed logs
- Execution time metrics

### Report Location

```
playwright-report/index.html
```

## 📸 Screenshots

Screenshots are automatically captured:

- **On Failure** - When a test fails
- **Manual** - Using `takeScreenshot()` method
- **Location** - `screenshots/` directory
- **Naming** - `filename-timestamp.png`

## 🎥 Video Recording

Videos are recorded for debugging:

- **Configuration** - `RECORD_VIDEOS=true`
- **Retention** - Only on failure (default)
- **Location** - `videos/` directory
- **Linked** - In HTML reports

## 🐛 Troubleshooting

### Issue: Tests Timeout

**Solution:**
```bash
# Increase timeout in .env.local
TIMEOUT=180000  # 3 minutes
```

### Issue: Selectors Not Found

**Check:**
1. Website layout may have changed
2. Update selectors in `pages/` files
3. Use Playwright Inspector: `npm run test:debug`

### Issue: Date Selection Not Working

**Check:**
1. Booking.com may update date picker format
2. Inspect calendar structure
3. Update selectors in `HomePage.js`

### Issue: Filter Not Applying

**Try:**
1. Wait for results to load: `await searchResultsPage.waitForSearchResults()`
2. Check price filter selectors
3. Review filter implementation in `SearchResultsPage.js`

### Debug with Inspector

```bash
npx playwright test --debug
```

### Enable Verbose Logging

```bash
DEBUG=* npm test
```

### View Trace Files

Trace files are saved for failed tests and can be viewed in Playwright Inspector:

```bash
npx playwright show-trace ./test-results/trace.zip
```

## 📝 Writing New Tests

### Basic Test Template

```javascript
import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
import { Logger } from '../utils/logger.js';
import { testData } from '../utils/testData.js';

test('My Test', async ({ page }) => {
  const homePage = new HomePage(page);
  Logger.info('Starting test');

  await homePage.gotoBookingHome();
  // ... test steps ...
  
  Logger.info('Test completed');
});
```

## 🔄 Continuous Integration

For CI/CD pipelines, use:

```bash
# Headless mode
HEADLESS=true npm test

# With retries
RETRIES=2 npm test

# Single worker (faster on CI)
WORKERS=1 npm test
```

## 📚 Resources

- **Playwright Docs** - https://playwright.dev
- **Best Practices** - https://playwright.dev/docs/pom
- **Test Configuration** - https://playwright.dev/docs/test-configuration
- **Debugging** - https://playwright.dev/docs/debug

## 📄 License

MIT

## 👨‍💻 Support

For issues or questions:
1. Check troubleshooting section
2. Review test logs
3. Run with debug mode
4. Check Playwright documentation

---

**Last Updated:** June 2024  
**Framework Version:** 1.0.0  
**Playwright Version:** ^1.40.0
