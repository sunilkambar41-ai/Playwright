/**
 * Configuration Management
 * Handles environment-specific configuration and setup
 */

import dotenv from 'dotenv';

// Load environment variables from .env file
dotenv.config({ path: '.env.local' });
dotenv.config({ path: '.env' });

export const config = {
  // Application URLs
  baseURL: process.env.BASE_URL || 'https://www.booking.com',
  reportPath: process.env.REPORT_PATH || './playwright-report',
  screenshotPath: process.env.SCREENSHOT_PATH || './screenshots',
  videosPath: process.env.VIDEOS_PATH || './videos',

  // Browser Settings
  browserType: process.env.BROWSER || 'chromium',
  headless: process.env.HEADLESS === 'true' || false,
  slowMotion: parseInt(process.env.SLOW_MOTION || '0'),
  timeout: parseInt(process.env.TIMEOUT || '120000'),

  // Test Settings
  retries: parseInt(process.env.RETRIES || '0'),
  workers: parseInt(process.env.WORKERS || '1'),
  video: process.env.VIDEO || 'retain-on-failure',
  trace: process.env.TRACE || 'on-first-retry',

  // Feature Flags
  takeScreenshots: process.env.TAKE_SCREENSHOTS !== 'false',
  recordVideos: process.env.RECORD_VIDEOS !== 'false',
  debugMode: process.env.DEBUG === 'true',

  // Proxy Settings (if needed)
  proxy: process.env.PROXY_URL ? {
    server: process.env.PROXY_URL,
    username: process.env.PROXY_USERNAME,
    password: process.env.PROXY_PASSWORD,
  } : undefined,

  // Authentication (if needed)
  credentials: {
    username: process.env.TEST_USERNAME || '',
    password: process.env.TEST_PASSWORD || '',
  },
};

/**
 * Log current configuration (masks sensitive data)
 */
export function logConfig() {
  const safeConfig = {
    ...config,
    credentials: {
      username: config.credentials.username ? '***' : '',
      password: config.credentials.password ? '***' : '',
    }
  };

  console.log('Test Configuration:');
  console.log(JSON.stringify(safeConfig, null, 2));
}

/**
 * Validate required configuration values
 */
export function validateConfig() {
  const errors = [];

  if (!config.baseURL) {
    errors.push('BASE_URL is required');
  }

  if (!['chromium', 'firefox', 'webkit'].includes(config.browserType)) {
    errors.push(`Invalid browser type: ${config.browserType}`);
  }

  if (errors.length > 0) {
    throw new Error(`Configuration validation failed:\n${errors.join('\n')}`);
  }
}
