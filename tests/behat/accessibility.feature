@local @local_delegateaccount @javascript @accessibility
Feature: The pages of delegated accounts are accessible
  In order to use the plugin with any ability
  As an administrator or an authorised user
  I need its pages to meet accessibility standards

  Background:
    Given the following "users" exist:
      | username | firstname | lastname   | email           |
      | ada      | Ada       | Authorised | ada@example.com |
      | tom      | Tom       | Target     | tom@example.com |
    And the following "roles" exist:
      | shortname    | name                   | archetype |
      | delegateuser | Delegated account user |           |
    And the following "permission overrides" exist:
      | capability                | permission | role         | contextlevel | reference |
      | local/delegateaccount:use | Allow      | delegateuser | System       |           |
    And the following "role assigns" exist:
      | user | role         | contextlevel | reference |
      | ada  | delegateuser | System       |           |
    And the following "local_delegateaccount > delegations" exist:
      | user | account |
      | ada  | tom     |

  Scenario: The tabs of the management page
    Given I log in as "admin"
    And I change window size to "large"
    When I visit "/local/delegateaccount/pages/manage.php"
    Then "Ada Authorised" "table_row" should exist
    And the page should meet accessibility standards
    And I visit "/local/delegateaccount/pages/manage.php?tab=historical"
    And I should see "Nobody has lost the permission"
    And the page should meet accessibility standards
    And I visit "/local/delegateaccount/pages/manage.php?tab=delegations"
    And "Tom Target" "table_row" should exist
    And the page should meet accessibility standards

  Scenario: The pages of a person, of a delegation and of its activity
    Given I log in as "admin"
    And I change window size to "large"
    And I visit "/local/delegateaccount/pages/manage.php"
    When I click on "Ada Authorised" "link" in the "Ada Authorised" "table_row"
    Then "Tom Target" "table_row" should exist
    And the page should meet accessibility standards
    And I click on "Tom Target" "link" in the "Tom Target" "table_row"
    And I should see "Created by Admin User"
    And the page should meet accessibility standards
    And I click on "Session permissions" "link" in the "region-main" "region"
    And I set the field "Search capabilities" to "moodle/user:editownprofile"
    And I should see "moodle/user:editownprofile"
    And the page should meet accessibility standards
    And I visit "/local/delegateaccount/pages/manage.php"
    And I click on "Ada Authorised" "link" in the "Ada Authorised" "table_row"
    And I click on "View the activity of Ada Authorised as Tom Target" "link" in the "Tom Target" "table_row"
    And I should see "What Ada Authorised did as Tom Target"
    And the page should meet accessibility standards

  Scenario: The accounts of an authorised user
    Given I log in as "ada"
    And I visit "/local/delegateaccount/pages/accounts.php"
    When I click on "Skip tour" "button"
    Then "Tom Target" "list_item" should exist
    And the page should meet accessibility standards

  Scenario: The test notification page
    Given I log in as "admin"
    When I visit "/local/delegateaccount/pages/testnotification.php"
    Then I should see "Send a test notification"
    And the page should meet accessibility standards
