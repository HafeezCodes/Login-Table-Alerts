// TestFramework/Steps/Tables/tables.steps.js
const { createBdd } = require('playwright-bdd');
const { expect } = require('@playwright/test');
const { TablesPage } = require('../../Pages/TablesPage');

const { Given, Then } = createBdd();

Given('I am on the tables page', async ({ page }) => {
  const tablesPage = new TablesPage(page);
  await tablesPage.goto();
});

Then('I should see {string} in Example 1 table', async ({ page }, firstName) => {
  const tablesPage = new TablesPage(page);
  const exists = await tablesPage.isFirstNameInExample1(firstName);
  expect(exists).toBe(true);
});

Then('I should see {string} in Example 2 table', async ({ page }, firstName) => {
  const tablesPage = new TablesPage(page);
  const exists = await tablesPage.isFirstNameInExample2(firstName);
  expect(exists).toBe(true);
});

// Uses POM to read names from locators and log them (visible in trace viewer)
Then('I log both names in the trace', async ({ page }) => {
  const tablesPage = new TablesPage(page);
  const concatenated = await tablesPage.getConcatenatedNames('Tim', 'Jason');
  console.log(`Concatenated names: ${concatenated}`);
});
