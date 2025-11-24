Feature: Verify first names in tables
  As a user
  I want to verify specific first names in both tables
  So that I can ensure the data is correct

  @tables_check
  Scenario: Verify Tim and Jason first names exist in the two tables
    Given I am on the tables page
    Then I should see "Tim" in Example 1 table
    And I should see "Jason" in Example 2 table
    And I log both names in the trace
