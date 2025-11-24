// TestFramework/Pages/AlertsPage.js
class AlertsPage {
  constructor(page) {
    this.page = page;
    this.jsAlertButton = page.locator('text=Click for JS Alert');
    this.jsConfirmButton = page.locator('text=Click for JS Confirm');
    this.jsPromptButton = page.locator('text=Click for JS Prompt');
    this.resultText = page.locator('#result');
  }

  async goto() {
    await this.page.goto('https://the-internet.herokuapp.com/javascript_alerts');
  }

  // Clicks the JS Alert button, presses OK, returns the alert message
  async handleJsAlert() {
    let messageText = '';

    this.page.once('dialog', async dialog => {
      messageText = dialog.message();
      await dialog.accept(); // press OK
    });

    await this.jsAlertButton.click();
    await this.page.waitForTimeout(300); // small wait to let handler run
    return messageText;
  }

  // Clicks the JS Confirm button, presses OK, returns the alert message
  async handleJsConfirm() {
    let messageText = '';

    this.page.once('dialog', async dialog => {
      messageText = dialog.message();
      await dialog.accept(); // press OK
    });

    await this.jsConfirmButton.click();
    await this.page.waitForTimeout(300);
    return messageText;
  }

  // Clicks JS Prompt, enters text, presses OK, returns the alert message
  async handleJsPrompt(promptInput) {
    let messageText = '';

    this.page.once('dialog', async dialog => {
      messageText = dialog.message();
      await dialog.accept(promptInput); // enter text + OK
    });

    await this.jsPromptButton.click();
    await this.page.waitForTimeout(300);
    return messageText;
  }

  async getResultText() {
    const text = await this.resultText.textContent();
    return text ? text.trim() : '';
  }
}

module.exports = { AlertsPage };
