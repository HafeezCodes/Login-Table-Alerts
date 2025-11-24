// TestFramework/Steps/Login/login.steps.js
const { createBdd } = require('playwright-bdd');
const { expect } = require('@playwright/test');
const { LoginPage } = require('../../Pages/LoginPage');

const { Given, When, Then } = createBdd();

Given('I am on the login page', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
});


When('I log in with valid credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const username = process.env.LOGIN_USERNAME;
  const password = process.env.LOGIN_PASSWORD;

  if (!username || !password) {
    throw new Error('LOGIN_USERNAME or LOGIN_PASSWORD not set in .env');
  }

  await loginPage.login(username, password);
});

Then('I should be redirected to the secure area', async ({ page }) => {
  await page.waitForURL('https://the-internet.herokuapp.com/secure', {
    waitUntil: 'load'
  });
  expect(page.url()).toBe('https://the-internet.herokuapp.com/secure');
});

Then('I should see a success message {string}', async ({ page }, expectedMessage) => {
  const loginPage = new LoginPage(page);
  const message = await loginPage.getFlashMessageText();
  expect(message).toContain(expectedMessage);
});
