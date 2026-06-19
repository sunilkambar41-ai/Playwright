# Playwright Booking.com Automation Framework - Complete File Index

## 📌 Quick Navigation

- **Want to run tests?** → See [RUN_TESTS.sh](RUN_TESTS.sh) or [QUICK_START.md](QUICK_START.md)
- **Need full documentation?** → See [COMPREHENSIVE_GUIDE.md](COMPREHENSIVE_GUIDE.md)
- **Want to understand the setup?** → See [FRAMEWORK_SUMMARY.md](FRAMEWORK_SUMMARY.md)
- **Need specific files?** → See sections below

---

## 📁 Complete File Structure

### 🎯 **Page Objects** (pages/)
| File | Purpose | Key Methods |
|------|---------|------------|
| `BasePage.js` | Base class for all pages | navigateTo, click, fillInput, takeScreenshot, waitForElement |
| `HomePage.js` | Booking.com homepage | searchDestination, selectCheckInDate, selectCheckOutDate, setGuestDetails, clickSearch |
| `SearchResultsPage.js` | Search results page | applyPriceFilter, sortByLowestPrice, getHotelDetails, clickHotelCard, getHotelCardsCount |
| `HotelDetailsPage.js` | Hotel details page | getHotelName, getHotelRating, getHotelPrice, verifyHotelDetails, getHotelSummary |

**Use:** These define the page structure and interactions. Used by tests to perform actions.

---

### 🧪 **Tests** (tests/)
| File | Purpose | Test Scenarios |
|------|---------|---------------|
| `bookingE2E.spec.js` | **MAIN E2E TESTS** | ✓ Complete Hotel Search Flow<br/>✓ Alternative Search Test<br/>✓ Filter & Sort Verification |
| `test1.spec.js` | Additional tests | Demo/placeholder tests |
| `example.spec.js` | Example tests | Playwright example tests |

**Use:** Run these with `npm test` or `npm run test:booking`

---

### 🛠️ **Utilities** (utils/)
| File | Purpose | Key Functions/Classes |
|------|---------|----------------------|
| `config.js` | Configuration management | config object, logConfig(), validateConfig() |
| `testData.js` | Test data and locators | testData object, getTestData() function |
| `logger.js` | Structured logging | Logger.info(), debug(), warn(), error() |
| `helpers.js` | Helper utilities | wait(), getTimestamp(), generateUniqueId(), isValidUrl() |

**Use:** Imported by page objects and tests for data, configuration, and utilities.

---

### ⚙️ **Configuration Files**
| File | Purpose | Edit? |
|------|---------|-------|
| `playwright.config.js` | Playwright test configuration | ✓ Can edit for different settings |
| `package.json` | Node.js dependencies | ✓ Add more packages as needed |
| `.env.local` | Environment variables | ✓ **Recommended** - customize here |
| `.env.example` | Template for .env | Reference only |
| `.gitignore` | Git ignore rules | Usually no |

**Edit:** Primarily `.env.local` and `package.json` for customization.

---

### 📚 **Documentation Files**
| File | Purpose | Read When |
|------|---------|-----------|
| `QUICK_START.md` | 5-minute quick reference | Getting started quickly |
| `COMPREHENSIVE_GUIDE.md` | Full framework documentation | Need detailed explanations |
| `FRAMEWORK_SUMMARY.md` | Setup summary and checklist | Understanding what was created |
| `README.md` | Original framework readme | General information |
| `RUN_TESTS.sh` | Execution guide and commands | Need test commands |
| `verify-setup.sh` | Setup verification script | After installation |
| `INDEX.md` | This file | Find specific files |

**Start with:** [QUICK_START.md](QUICK_START.md)

---

### 📦 **Support Files**
| File | Purpose |
|------|---------|
| `fixtures/pageFixtures.js` | Playwright fixtures (if needed) |
| `QUICK_REFERENCE.js` | Quick reference code snippets |
| `package-lock.json` | Locked dependency versions |

---

## 🎬 Typical Workflows

### 1️⃣ **Run Tests (First Time)**
```bash
npm install
npx playwright install chromium
npm run test:booking
npm run report
```
**Files Used:** package.json, playwright.config.js, tests/bookingE2E.spec.js

### 2️⃣ **Modify Test Data**
Edit: `utils/testData.js`
```javascript
searchLocation: 'Delhi',        // Change destination
checkInDate: '2025-09-15',      // Change dates
priceFilterMax: 5000,           // Change price
```

### 3️⃣ **Debug Failing Test**
```bash
npm run test:debug
```
**Files Checked:** pages/*.js (update locators if needed)

### 4️⃣ **Change Environment Settings**
Edit: `.env.local`
```env
HEADLESS=true
TIMEOUT=180000
RETRIES=2
```

### 5️⃣ **Add New Test**
Create: `tests/myTest.spec.js`
```javascript
import { HomePage } from '../pages/HomePage.js';
import { test } from '@playwright/test';

test('My Test', async ({ page }) => {
  const home = new HomePage(page);
  // ... test steps ...
});
```

### 6️⃣ **Update Page Selectors**
Edit: `pages/HomePage.js` or relevant page
```javascript
get searchInput() {
  return this.page.locator('updated-selector');
}
```

---

## 📊 File Breakdown by Purpose

### **Core Framework**
- `pages/BasePage.js` - Foundation
- `playwright.config.js` - Playwright settings
- `package.json` - Dependencies

### **Test Definitions**
- `tests/bookingE2E.spec.js` - Main tests
- `utils/testData.js` - Test parameters
- `utils/config.js` - Configuration

### **Utilities & Helpers**
- `utils/logger.js` - Logging
- `utils/helpers.js` - Helper functions
- `pages/HomePage.js, SearchResultsPage.js, HotelDetailsPage.js` - Page objects

### **Configuration**
- `.env.local` - Environment variables
- `.env.example` - Template
- `.gitignore` - Git rules

### **Documentation**
- `QUICK_START.md` - Quick reference
- `COMPREHENSIVE_GUIDE.md` - Full docs
- `FRAMEWORK_SUMMARY.md` - Overview
- `RUN_TESTS.sh` - Execution guide

---

## 🔍 File Sizes & Lines of Code

| File | Size | Purpose |
|------|------|---------|
| `pages/BasePage.js` | ~170 lines | Base functionality |
| `pages/HomePage.js` | ~240 lines | Homepage interactions |
| `pages/SearchResultsPage.js` | ~280 lines | Results page operations |
| `pages/HotelDetailsPage.js` | ~280 lines | Details page verification |
| `tests/bookingE2E.spec.js` | ~200 lines | E2E test scenarios |
| `utils/testData.js` | ~60 lines | Test data & locators |
| `utils/config.js` | ~80 lines | Configuration |
| `utils/logger.js` | ~40 lines | Logging utility |
| `utils/helpers.js` | ~65 lines | Helper functions |

---

## 📝 Import Dependencies

### Page Objects
```javascript
// imports from BasePage, Logger, Helpers
import { BasePage } from './BasePage.js';
import { expect } from '@playwright/test';
import { Logger } from '../utils/logger.js';
```

### Tests
```javascript
// imports Page Objects and utilities
import { HomePage } from '../pages/HomePage.js';
import { testData } from '../utils/testData.js';
import { test, expect } from '@playwright/test';
```

### Utilities
```javascript
// config.js imports dotenv
import dotenv from 'dotenv';

// testData exports constants and functions
export const testData = { ... };
export function getTestData(path) { ... }
```

---

## 🚀 Execution Flow

```
1. User runs: npm run test:booking
   ↓
2. Playwright loads: playwright.config.js
   ↓
3. Tests load from: tests/bookingE2E.spec.js
   ↓
4. Tests import Page Objects: pages/*.js
   ↓
5. Page Objects import Utils: utils/*.js
   ↓
6. Environment loaded from: .env.local
   ↓
7. Tests execute with Playwright
   ↓
8. Results saved to: test-results/
   ↓
9. Report generated: playwright-report/
```

---

## 🎯 Key Configuration Points

### To Change Test Data
**File:** `utils/testData.js`
```javascript
export const testData = {
  booking: {
    searchLocation: 'Bangalore',    ← Change here
    checkInDate: '2025-08-15',      ← Change here
    // ...
  }
}
```

### To Change Environment Settings
**File:** `.env.local`
```env
BROWSER=chromium                    ← Change here
HEADLESS=false                      ← Change here
TIMEOUT=120000                      ← Change here
```

### To Update Page Selectors
**Files:** `pages/HomePage.js`, etc.
```javascript
get searchInput() {
  return this.page.locator('new-selector');  ← Change here
}
```

### To Add New Test
**File:** `tests/bookingE2E.spec.js`
```javascript
test('My New Test', async ({ page }) => {
  // Add test steps
});
```

---

## 📋 Checklist: What to Do First

- [ ] Read [QUICK_START.md](QUICK_START.md) (5 mins)
- [ ] Run `npm install` 
- [ ] Run `npx playwright install chromium`
- [ ] Run `npm run test:booking`
- [ ] Run `npm run report` to see results
- [ ] Modify `utils/testData.js` to test different locations
- [ ] Read [COMPREHENSIVE_GUIDE.md](COMPREHENSIVE_GUIDE.md) for details
- [ ] Add your own tests in `tests/`

---

## 🔗 File Dependencies

```
playwright.config.js
  └─ No internal dependencies

tests/bookingE2E.spec.js
  ├─ pages/HomePage.js
  ├─ pages/SearchResultsPage.js
  ├─ pages/HotelDetailsPage.js
  └─ utils/testData.js

pages/HomePage.js
  ├─ pages/BasePage.js
  ├─ utils/logger.js
  └─ utils/helpers.js

pages/SearchResultsPage.js
  ├─ pages/BasePage.js
  ├─ utils/logger.js
  └─ utils/helpers.js

pages/HotelDetailsPage.js
  ├─ pages/BasePage.js
  ├─ utils/logger.js
  └─ utils/helpers.js

pages/BasePage.js
  ├─ utils/logger.js
  └─ utils/helpers.js

utils/config.js
  └─ dotenv (npm package)

utils/testData.js
  └─ No dependencies

utils/logger.js
  └─ No dependencies

utils/helpers.js
  └─ No dependencies
```

---

## 📞 File-Specific Questions

**Q: How do I change the search location?**
A: Edit `utils/testData.js` - `searchLocation` property

**Q: How do I run tests without seeing the browser?**
A: Edit `.env.local` - set `HEADLESS=true`

**Q: Where are test results stored?**
A: `test-results/` folder (auto-generated)

**Q: Where are screenshots stored?**
A: `screenshots/` folder (auto-generated on failure)

**Q: How do I update element selectors?**
A: Edit `pages/HomePage.js` or other page files

**Q: How do I add test data?**
A: Edit `utils/testData.js` - add to `testData` object

**Q: How do I see the HTML report?**
A: Run `npm run report` - opens in browser

---

## ✅ All Files Created & Ready

```
✓ 4 Page Objects
✓ 3 Test Files with E2E Scenarios
✓ 4 Utility Files
✓ 3 Configuration Files
✓ 6 Documentation Files
✓ Verified & Ready to Run
```

---

**Framework is complete and ready to use!**

**Next Step:** Run `npm run test:booking`
