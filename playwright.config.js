// playwright.config.js
const { defineConfig } = require('@playwright/test');
const { defineBddConfig } = require('playwright-bdd');
require('dotenv').config();

// BDD config for playwright-bdd
const testDir = defineBddConfig({
  features: [
    'TestFramework/Features/**/*.feature'
  ],
  steps: [
    'TestFramework/Steps/**/*.js'
  ],
  outputDir: 'reviewer', // where traces & artifacts go for bddgen, etc.
});

module.exports = defineConfig({
  testDir,
  use: {
    headless: false,
    trace: 'on',
    screenshot: 'only-on-failure',
    video: 'off'
  },
  reporter: [
    ['html', { outputFolder: 'playwright-report' }],
    ['allure-playwright']
  ]
});
