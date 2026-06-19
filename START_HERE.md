# 🚀 START HERE - Playwright Booking.com Automation Framework

## ✅ What You Have

A **complete, production-ready Playwright automation framework** for testing Booking.com with:

✓ Page Object Model (POM) design  
✓ 4 Page Objects with 40+ reusable methods  
✓ 3 E2E test scenarios  
✓ Comprehensive logging & configuration  
✓ Screenshot & video recording on failure  
✓ HTML test reports  
✓ Test data management  
✓ Environment variable support  

---

## ⚡ Quick Start (3 steps)

### Step 1: Install
```bash
npm install
npx playwright install chromium
```

### Step 2: Run
```bash
npm run test:booking
```

### Step 3: View
```bash
npm run report
```

That's it! 🎉

---

## 📚 Documentation Files

Read in this order:

1. **THIS FILE** - You are here
2. **[QUICK_START.md](QUICK_START.md)** - 5-minute quick reference
3. **[INDEX.md](INDEX.md)** - File structure guide
4. **[COMPREHENSIVE_GUIDE.md](COMPREHENSIVE_GUIDE.md)** - Full documentation
5. **[FRAMEWORK_SUMMARY.md](FRAMEWORK_SUMMARY.md)** - What was created

---

## 🎯 What The Tests Do

```
1. Navigate to booking.com
2. Search for "Bangalore" hotels
3. Select dates: Aug 15-20
4. Select: 2 adults, 1 room
5. Click Search
6. Apply price filter (max 8000)
7. Sort by lowest price
8. Click first hotel
9. Verify: name, rating, price displayed
10. Capture screenshot
11. Generate HTML report
```

All automated! ✓

---

## 📂 Project Structure

```
pages/              → Page Object Models (4 files)
tests/              → Test files (main: bookingE2E.spec.js)
utils/              → Configuration & helpers (4 files)
playwright.config   → Test settings
package.json        → Dependencies
.env.local          → Environment variables
```

---

## 🔧 How to Use

### Run Tests (Visible Browser)
```bash
npm run test:booking
```

### Run Tests (Headless)
```bash
HEADLESS=true npm test
```

### Debug Tests
```bash
npm run test:debug
```

### View Results
```bash
npm run report
```

### Change Test Location
Edit `utils/testData.js`:
```javascript
searchLocation: 'Delhi',  // Change from Bangalore
```

### Change Test Dates
Edit `utils/testData.js`:
```javascript
checkInDate: '2025-09-15',
checkOutDate: '2025-09-20',
```

---

## 📊 Test Scenarios

### 1. Complete Hotel Search (Main)
```
✓ Search → Filter → Sort → View Details → Verify
```

### 2. Alternative Search
```
✓ Quick search with all parameters
```

### 3. Filter & Sort Verification
```
✓ Focused test on filter and sort functionality
```

Run all: `npm test`  
Run main: `npm run test:booking`

---

## 🎬 Example Commands

```bash
# Install everything
npm install
npx playwright install chromium

# Run visible tests
npm run test:booking

# Run headless
HEADLESS=true npm test

# Debug step-by-step
npm run test:debug

# Run specific test
npx playwright test tests/bookingE2E.spec.js -g "Complete Hotel Search"

# Watch with slow motion
SLOW_MOTION=2000 npm run test:booking

# View results
npm run report

# Verify setup
bash verify-setup.sh
```

---

## 🛠️ Customization (Most Common)

### Change Search Destination
```
File: utils/testData.js
Line: searchLocation: 'Bangalore'
Change to: searchLocation: 'Delhi'
```

### Change Dates
```
File: utils/testData.js
Lines: checkInDate, checkOutDate
```

### Change Price Filter
```
File: utils/testData.js
Line: priceFilterMax: 8000
Change to: priceFilterMax: 5000
```

### Run Without Browser Visible
```
File: .env.local
Line: HEADLESS=false
Change to: HEADLESS=true
```

### Increase Timeout (if tests are slow)
```
File: .env.local
Line: TIMEOUT=120000
Change to: TIMEOUT=180000
```

---

## 📸 Where Artifacts Go

| Artifact | Location | When |
|----------|----------|------|
| Screenshots | `screenshots/` | On test failure |
| Videos | `videos/` | On test failure (configurable) |
| HTML Reports | `playwright-report/` | After each test run |
| Test Results | `test-results/` | After each test run |

View report: `npm run report`

---

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| Tests timeout | `TIMEOUT=180000 npm test` |
| Can't see browser | `npm run test:headed` |
| Selectors not found | `npm run test:debug` |
| Dates won't select | Check if Booking.com layout changed, update selectors in `pages/HomePage.js` |
| Filter not applying | Make sure results load: check `SearchResultsPage.js` |

---

## 📝 Project Files Summary

### Page Objects (4 files)
- `BasePage.js` - Common methods
- `HomePage.js` - Homepage search
- `SearchResultsPage.js` - Results filtering/sorting
- `HotelDetailsPage.js` - Details verification

### Tests (1 main file)
- `bookingE2E.spec.js` - 3 E2E test scenarios

### Utilities (4 files)
- `config.js` - Configuration
- `testData.js` - Test parameters
- `logger.js` - Logging
- `helpers.js` - Helper functions

### Configuration (3 files)
- `playwright.config.js` - Test settings
- `package.json` - Dependencies
- `.env.local` - Environment variables

### Documentation (7 files)
- `START_HERE.md` - This file
- `QUICK_START.md` - Quick reference
- `INDEX.md` - File guide
- `COMPREHENSIVE_GUIDE.md` - Full docs
- `FRAMEWORK_SUMMARY.md` - Setup summary
- `RUN_TESTS.sh` - Execution guide
- `verify-setup.sh` - Verification

---

## ✨ Key Features

✓ **Page Object Model** - Maintainable, reusable  
✓ **3 Test Scenarios** - Different workflows covered  
✓ **Comprehensive Logging** - Detailed test execution logs  
✓ **Auto Screenshots** - On failure automatically  
✓ **Video Recording** - For debugging  
✓ **HTML Reports** - Beautiful, detailed results  
✓ **Environment Config** - Easy customization  
✓ **Test Data Management** - Centralized test parameters  
✓ **Ready to Run** - No additional setup needed  

---

## 🚀 Next Steps

### Immediate (5 minutes)
1. Run `npm install`
2. Run `npm run test:booking`
3. Run `npm run report`

### Soon (30 minutes)
1. Read `QUICK_START.md`
2. Modify `utils/testData.js` (change location)
3. Run tests again with your data

### Later (1-2 hours)
1. Read `COMPREHENSIVE_GUIDE.md`
2. Understand page objects structure
3. Add your own test scenarios
4. Customize selectors if Booking.com changes

---

## 💡 Tips

- **Want to watch tests run?** Use `npm run test:headed`
- **Need to debug?** Use `npm run test:debug`
- **Can't see browser?** Check `.env.local` - set `HEADLESS=false`
- **Tests too slow?** Check if network is slow or increase `TIMEOUT`
- **Selectors not found?** Booking.com might have updated - update in `pages/*.js`

---

## 🎓 Learning Path

```
1. Run tests (5 min)
   npm run test:booking

2. Look at results (5 min)
   npm run report

3. Read documentation (15 min)
   Read QUICK_START.md

4. Modify test data (10 min)
   Edit utils/testData.js

5. Read full guide (30 min)
   Read COMPREHENSIVE_GUIDE.md

6. Add new tests (30 min)
   Create new test file
```

---

## 📞 Common Questions

**Q: How do I run just one test?**
A: `npx playwright test tests/bookingE2E.spec.js -g "test-name"`

**Q: How do I run without browser?**
A: Set `HEADLESS=true` in `.env.local`

**Q: Where are screenshots?**
A: `screenshots/` folder

**Q: How do I see results?**
A: `npm run report`

**Q: Can I change the destination?**
A: Yes, edit `utils/testData.js`

**Q: Can I change dates?**
A: Yes, edit `utils/testData.js`

**Q: Can I add more test scenarios?**
A: Yes, add to `tests/bookingE2E.spec.js`

---

## ✅ Verification

After setup, verify everything:

```bash
bash verify-setup.sh
```

This checks:
- Node.js installed
- npm installed
- Dependencies installed
- Playwright browsers installed
- All required files exist
- Project structure correct

---

## 🎉 Ready!

Your framework is **complete and ready to use**.

### Go run your first test:

```bash
npm run test:booking
```

---

**Questions?** Read [QUICK_START.md](QUICK_START.md) or [COMPREHENSIVE_GUIDE.md](COMPREHENSIVE_GUIDE.md)

**Need help finding a file?** Check [INDEX.md](INDEX.md)

**Want full details?** Read [FRAMEWORK_SUMMARY.md](FRAMEWORK_SUMMARY.md)
