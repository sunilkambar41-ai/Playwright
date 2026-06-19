# Playwright Booking.com Framework - Quick Start Guide

## 🚀 Quick Start (5 minutes)

### 1. Install Dependencies
```bash
npm install
npx playwright install chromium
```

### 2. Run Tests
```bash
# Main test with browser visible
npm run test:booking

# Or run all tests
npm test
```

### 3. View Reports
```bash
npm run report
```

---

## 📋 Common Commands

| Command | Description |
|---------|-------------|
| `npm test` | Run all tests |
| `npm run test:booking` | Run Booking E2E tests (headed mode) |
| `npm run test:headed` | Run tests with browser visible |
| `npm run test:debug` | Debug tests step-by-step |
| `npm run test:chrome` | Run on Chrome only |
| `npm run report` | View HTML report |

---

## 🎯 Test Scenarios

### 1. Main E2E Test
```
✓ Complete hotel search flow
✓ Apply price filter
✓ Sort by lowest price
✓ Verify hotel details
✓ Capture screenshots
```

**Command:** `npx playwright test tests/bookingE2E.spec.js -g "Complete Hotel Search"`

### 2. Alternative Search Test
```
✓ Quick search with all parameters
✓ Retrieve multiple hotels
✓ Verify first hotel details
```

**Command:** `npx playwright test tests/bookingE2E.spec.js -g "Alternative"`

### 3. Filter & Sort Test
```
✓ Search with filters
✓ Sort by price
✓ Verify results count
```

**Command:** `npx playwright test tests/bookingE2E.spec.js -g "Filter and Sort"`

---

## 📁 File Structure Quick Reference

```
pages/
  ├── BasePage.js            → Common methods (click, fill, wait, screenshot)
  ├── HomePage.js            → Search functionality
  ├── SearchResultsPage.js   → Results, filters, sorting
  └── HotelDetailsPage.js    → Hotel info, verification

utils/
  ├── config.js              → Environment settings
  ├── logger.js              → Logging functions
  ├── helpers.js             → Helper utilities (wait, timestamp, etc.)
  └── testData.js            → Test data + locators

tests/
  └── bookingE2E.spec.js     → Main test scenarios
```

---

## 🔧 Configuration Quick Tips

### Change Test Destination
```javascript
// In utils/testData.js
export const testData = {
  booking: {
    searchLocation: 'Delhi',  // Change from 'Bangalore'
    // ...
  }
};
```

### Change Dates
```javascript
// In utils/testData.js
checkInDate: '2025-09-15',    // Format: YYYY-MM-DD
checkOutDate: '2025-09-20',
```

### Change Price Filter
```javascript
priceFilterMax: 5000,  // Change from 8000
```

### Run in Headless Mode
```bash
HEADLESS=true npm test
```

### Increase Timeout
```bash
TIMEOUT=180000 npm test
```

---

## 📸 Screenshots & Videos

### Screenshots
- **Location:** `screenshots/` folder
- **When:** On test failure (automatic)
- **Manual:** Use `await page.takeScreenshot()` in tests

### Videos
- **Location:** `videos/` folder
- **When:** On failure (configurable)
- **View:** Embedded in HTML report

### Clear Old Artifacts
```bash
rm -rf screenshots videos playwright-report
```

---

## 📊 HTML Report Navigation

After running tests:

```bash
npm run report
```

**Report includes:**
- ✓ Test results (passed/failed/skipped)
- 📸 Screenshots on failure
- 🎥 Video recordings
- 📝 Detailed logs
- ⏱️ Execution times

---

## 🐛 Debug Mode

### Visual Debugging
```bash
npm run test:debug
```
This opens Playwright Inspector - step through tests, inspect elements, modify locators.

### View Browser Actions
```bash
npm run test:headed
```
Runs with browser visible so you can see what's happening.

### Check Logs
```bash
TRACE=on npm test
```
View detailed execution traces in HTML report.

---

## 🔍 Element Inspection

### Find Locators
```bash
npx playwright codegen https://www.booking.com
```
This opens the Playwright Codegen tool to record and inspect elements.

### Update Locators
1. Open element in browser DevTools
2. Find the selector
3. Update in corresponding `pages/*.js` file
4. Re-run test

---

## ⚠️ Common Issues

### Tests Timeout
```bash
TIMEOUT=180000 npm test
```

### Selectors Not Found
1. Run with browser visible: `npm run test:headed`
2. Use debug mode: `npm run test:debug`
3. Check if Booking.com layout changed
4. Update selectors in `pages/` files

### Date Selection Issues
- Check if date picker format changed
- Update selectors in `HomePage.js`
- Use `npm run test:debug` to inspect

### Filter Not Working
- Verify price range is valid for destination
- Wait for results: `await searchResultsPage.waitForSearchResults()`
- Check filter selectors

---

## 🚀 Running in CI/CD

```bash
# Set environment variables
export HEADLESS=true
export WORKERS=1
export RETRIES=2

# Run tests
npm test

# View report (after pipeline)
npm run report
```

---

## 📚 Key Methods

### HomePage Methods
```javascript
await homePage.gotoBookingHome();
await homePage.searchDestination('Bangalore');
await homePage.selectCheckInDate('15');
await homePage.selectCheckOutDate('20');
await homePage.setGuestDetails(2, 1);
await homePage.clickSearch();
```

### SearchResultsPage Methods
```javascript
await searchResultsPage.waitForSearchResults();
const count = await searchResultsPage.getHotelCardsCount();
const details = await searchResultsPage.getHotelDetails(0);
await searchResultsPage.applyPriceFilter(8000);
await searchResultsPage.sortByLowestPrice();
await searchResultsPage.clickHotelCard(0);
```

### HotelDetailsPage Methods
```javascript
await hotelDetailsPage.waitForHotelDetailsLoad();
const name = await hotelDetailsPage.getHotelName();
const rating = await hotelDetailsPage.getHotelRating();
const price = await hotelDetailsPage.getHotelPrice();
await hotelDetailsPage.verifyHotelDetails();
await hotelDetailsPage.captureHotelDetailsScreenshot();
```

---

## ✅ Checklist Before Running Tests

- [ ] Node.js installed (`node --version`)
- [ ] Dependencies installed (`npm install`)
- [ ] Browsers installed (`npx playwright install`)
- [ ] Internet connection available
- [ ] No other processes using port if needed
- [ ] .env.local created (optional, defaults work)

---

## 📞 Need Help?

1. **Check logs:** Look at console output for errors
2. **Use debug mode:** `npm run test:debug`
3. **Run headed:** `npm run test:headed`
4. **Read full guide:** See `COMPREHENSIVE_GUIDE.md`
5. **Check Playwright docs:** https://playwright.dev

---

**Happy Testing! 🎉**
