#!/bin/bash

# Playwright Booking.com Automation Framework - Setup Verification Script
# This script verifies that all components are properly set up

echo "================================================"
echo "Playwright Booking.com Framework Setup Check"
echo "================================================"
echo ""

# Check Node.js
echo "✓ Checking Node.js..."
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo "  ✓ Node.js installed: $NODE_VERSION"
else
    echo "  ✗ Node.js not found. Please install Node.js v14+"
    exit 1
fi

# Check npm
echo ""
echo "✓ Checking npm..."
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm --version)
    echo "  ✓ npm installed: v$NPM_VERSION"
else
    echo "  ✗ npm not found"
    exit 1
fi

# Check if node_modules exists
echo ""
echo "✓ Checking dependencies..."
if [ -d "node_modules" ]; then
    echo "  ✓ node_modules directory found"
else
    echo "  ✗ node_modules not found. Running: npm install"
    npm install
fi

# Check if @playwright/test is installed
if npm list @playwright/test > /dev/null 2>&1; then
    PW_VERSION=$(npm list @playwright/test 2>/dev/null | grep @playwright/test | head -1 | awk '{print $2}')
    echo "  ✓ @playwright/test installed: v$PW_VERSION"
else
    echo "  ✗ @playwright/test not installed"
fi

# Check if dotenv is installed
if npm list dotenv > /dev/null 2>&1; then
    echo "  ✓ dotenv installed"
else
    echo "  ✗ dotenv not installed. Running: npm install dotenv"
    npm install dotenv
fi

# Check project structure
echo ""
echo "✓ Checking project structure..."
REQUIRED_DIRS=("pages" "tests" "utils" "screenshots" "videos")
for dir in "${REQUIRED_DIRS[@]}"; do
    if [ -d "$dir" ]; then
        echo "  ✓ $dir/ directory exists"
    else
        echo "  ⚠ $dir/ directory not found"
    fi
done

# Check key files
echo ""
echo "✓ Checking key files..."
REQUIRED_FILES=(
    "playwright.config.js"
    "package.json"
    "pages/BasePage.js"
    "pages/HomePage.js"
    "pages/SearchResultsPage.js"
    "pages/HotelDetailsPage.js"
    "utils/config.js"
    "utils/logger.js"
    "utils/helpers.js"
    "utils/testData.js"
    "tests/bookingE2E.spec.js"
)

for file in "${REQUIRED_FILES[@]}"; do
    if [ -f "$file" ]; then
        echo "  ✓ $file exists"
    else
        echo "  ✗ $file missing"
    fi
done

# Check environment file
echo ""
echo "✓ Checking environment configuration..."
if [ -f ".env.local" ]; then
    echo "  ✓ .env.local exists"
else
    if [ -f ".env.example" ]; then
        echo "  ⚠ .env.local not found, but .env.example exists"
        echo "    Run: cp .env.example .env.local"
    fi
fi

# Check Playwright browsers
echo ""
echo "✓ Checking Playwright browsers..."
if [ -d ".playwright" ] || [ -d "$HOME/.cache/ms-playwright" ]; then
    echo "  ✓ Playwright browsers appear to be installed"
else
    echo "  ⚠ Playwright browsers may not be installed"
    echo "    Run: npx playwright install chromium"
fi

echo ""
echo "================================================"
echo "Setup verification complete!"
echo "================================================"
echo ""
echo "Next steps:"
echo "1. Run tests: npm run test:booking"
echo "2. View report: npm run report"
echo "3. Debug tests: npm run test:debug"
echo ""
echo "For more info: see QUICK_START.md"
