const { timeout } = require("../../playwright.config");

// TestFramework/Pages/TablesPage.js
class TablesPage {
  constructor(page) {
    this.page = page;
    this.example1Table = page.locator('#table1');
    this.example2Table = page.locator('#table2');
  }

  async goto() {
    await this.page.goto('https://the-internet.herokuapp.com/tables');
  }

  // Generic: check if a td with specific text exists in this table
  async _firstNameExistsInTable(table, firstName) {
    const cellLocator = table.locator(`tbody td:text-is("${firstName}")`);
    const count = await cellLocator.count();
    return count > 0;
  }

  async isFirstNameInExample1(firstName) {
    return this._firstNameExistsInTable(this.example1Table, firstName);
  }

  async isFirstNameInExample2(firstName) {
    return this._firstNameExistsInTable(this.example2Table, firstName);
  }

  // Get first name from Example 1 table (from DOM)
  async getFirstNameFromExample1(firstName) {
    const cell = this.example1Table.locator(`tbody td:text-is("${firstName}")`).first();
    const text = await cell.textContent();
    return text ? text.trim() : '';
  }

  // Get first name from Example 2 table (from DOM)
  async getFirstNameFromExample2(firstName) {
    const cell = this.example2Table.locator(`tbody td:text-is("${firstName}")`).first();
    const text = await cell.textContent();
    return text ? text.trim() : '';
  }

  // Concatenate the names actually found in the DOM
  async getConcatenatedNames(expectedName1, expectedName2) {
    const name1FromTable1 = await this.getFirstNameFromExample1(expectedName1);
    const name2FromTable2 = await this.getFirstNameFromExample2(expectedName2);
    return `${name1FromTable1} ${name2FromTable2}`;
  }
}

module.exports = { TablesPage };


//Constants
//Fristnaem = timeout
//2nd name = json

