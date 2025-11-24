// TestFramework/Steps/Alerts/alerts.steps.js
const { createBdd } = require('playwright-bdd');
const { expect } = require('@playwright/test');
const { AlertsPage } = require('../../Pages/AlertsPage');

const { Given, When, Then } = createBdd();

Given('I am on the JavaScript alerts page', async ({ page }) => {
  const alertsPage = new AlertsPage(page);
  await alertsPage.goto();
});

// ===== JS ALERT =====

When('I trigger and accept the JS Alert', async ({ page }) => {
  const alertsPage = new AlertsPage(page);
  const message = await alertsPage.handleJsAlert();
  console.log(`JS Alert message: ${message}`);
  // Verify the alert text itself
  expect(message).toBe('I am a JS Alert');
});

Then(
  'I should see the JS Alert result message {string}',
  async ({ page }, expectedResultText) => {
    const alertsPage = new AlertsPage(page);
    const result = await alertsPage.getResultText();
    expect(result).toBe(expectedResultText); // "You successfully clicked an alert"
  }
);

// ===== JS CONFIRM =====

When('I trigger and accept the JS Confirm', async ({ page }) => {
  const alertsPage = new AlertsPage(page);
  const message = await alertsPage.handleJsConfirm();
  console.log(`JS Confirm message: ${message}`);
  expect(message).toBe('I am a JS Confirm');
});

Then(
  'I should see the JS Confirm result message {string}',
  async ({ page }, expectedResultText) => {
    const alertsPage = new AlertsPage(page);
    const result = await alertsPage.getResultText();
    expect(result).toBe(expectedResultText); // "You clicked: Ok"
  }
);

// ===== JS PROMPT =====

When(
  'I trigger the JS Prompt and enter {string}',
  async ({ page }, promptInput) => {
    const alertsPage = new AlertsPage(page);
    const message = await alertsPage.handleJsPrompt(promptInput);
    console.log(`JS Prompt message: ${message}, input: ${promptInput}`);
    expect(message).toBe('I am a JS prompt');
  }
);

Then(
  'I should see the JS Prompt result message with {string}',
  async ({ page }, promptInput) => {
    const alertsPage = new AlertsPage(page);
    const result = await alertsPage.getResultText();
    expect(result).toBe(`You entered: ${promptInput}`); 
  }
);
