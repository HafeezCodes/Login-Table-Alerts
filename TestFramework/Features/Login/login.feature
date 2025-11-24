Feature: Login to secure area
  As a registered user
  I want to log in to the secure area
  So that I can access protected content

  Background:
    Given I am on the login page

  @login_happy_path
  Scenario: Successful login with valid credentials
    When I log in with valid credentials
    Then I should be redirected to the secure area
    And I should see a success message "You logged into a secure area!"
