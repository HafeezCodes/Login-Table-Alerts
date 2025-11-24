Feature: JavaScript alerts
  As a user
  I want to handle JavaScript alerts
  So that I can verify their messages and results

  Background:
    Given I am on the JavaScript alerts page

  @alerts
  Scenario: Handle JS Alert, Confirm and Prompt in one flow
    When I trigger and accept the JS Alert
    Then I should see the JS Alert result message "You successfully clicked an alert"
    When I trigger and accept the JS Confirm
    Then I should see the JS Confirm result message "You clicked: Ok"
    When I trigger the JS Prompt and enter "Hello Prompt"
    Then I should see the JS Prompt result message with "Hello Prompt"
