@local @local_delegateaccount @javascript
Feature: Filter the lists of delegated accounts
  In order to find a delegation among many
  As an administrator or an authorised user
  I need to search and filter the lists, combine the filters and clear them

  Background:
    Given the following "users" exist:
      | username | firstname | lastname   | email           |
      | ada      | Ada       | Authorised | ada@example.com |
      | bea      | Bea       | Authorised | bea@example.com |
      | cal      | Cal       | Authorised | cal@example.com |
      | dan      | Dan       | Authorised | dan@example.com |
      | eve      | Eve       | Authorised | eve@example.com |
      | fay      | Fay       | Former     | fay@example.com |
      | gil      | Gil       | Former     | gil@example.com |
      | tom      | Tom       | Target     | tom@example.com |
      | tia      | Tia       | Target     | tia@example.com |
      | tam      | Tam       | Target     | tam@example.com |
      | uma      | Uma       | Target     | uma@example.com |
    And the following "roles" exist:
      | shortname    | name                   | archetype |
      | delegateuser | Delegated account user |           |
      | formeruser   | Former account user    |           |
    And the following "permission overrides" exist:
      | capability                | permission | role         | contextlevel | reference |
      | local/delegateaccount:use | Allow      | delegateuser | System       |           |
      | local/delegateaccount:use | Allow      | formeruser   | System       |           |
    And the following "role assigns" exist:
      | user | role         | contextlevel | reference |
      | ada  | delegateuser | System       |           |
      | bea  | delegateuser | System       |           |
      | cal  | delegateuser | System       |           |
      | dan  | delegateuser | System       |           |
      | eve  | delegateuser | System       |           |
      | fay  | formeruser   | System       |           |
      | gil  | formeruser   | System       |           |

  Scenario: The authorised users are filtered by each status, by several and by search
    Given the following "local_delegateaccount > delegations" exist:
      | user | account | timestart   | timeend    |
      | ada  | tom     | ##-1 day##  | 0          |
      | bea  | tia     | ##+3 days## | 0          |
      | cal  | tam     | ##-3 days## | ##-1 day## |
      | dan  | uma     | ##-1 day##  | 0          |
    And the following "local_delegateaccount > revocations" exist:
      | user | account |
      | dan  | uma     |
    And I log in as "admin"
    And I change window size to "large"
    And I visit "/local/delegateaccount/pages/manage.php"
    And I click on "Status" "button" in the "region-main" "region"
    When I click on "Active" "checkbox" in the "[data-menu=status]" "css_element"
    Then I wait until "Bea Authorised" "table_row" does not exist
    And "Ada Authorised" "table_row" should exist
    And I click on "Active" "checkbox" in the "[data-menu=status]" "css_element"
    And I click on "Scheduled" "checkbox" in the "[data-menu=status]" "css_element"
    And I wait until "Ada Authorised" "table_row" does not exist
    And "Bea Authorised" "table_row" should exist
    And I click on "Scheduled" "checkbox" in the "[data-menu=status]" "css_element"
    And I click on "Expired" "checkbox" in the "[data-menu=status]" "css_element"
    And I wait until "Bea Authorised" "table_row" does not exist
    And "Cal Authorised" "table_row" should exist
    And I click on "Expired" "checkbox" in the "[data-menu=status]" "css_element"
    And I click on "Revoked" "checkbox" in the "[data-menu=status]" "css_element"
    And I wait until "Cal Authorised" "table_row" does not exist
    And "Dan Authorised" "table_row" should exist
    And I click on "Revoked" "checkbox" in the "[data-menu=status]" "css_element"
    And I click on "No delegations" "checkbox" in the "[data-menu=status]" "css_element"
    And I wait until "Dan Authorised" "table_row" does not exist
    And "Eve Authorised" "table_row" should exist
    And "Ada Authorised" "table_row" should not exist
    And I click on "Active" "checkbox" in the "[data-menu=status]" "css_element"
    And "Ada Authorised" "table_row" should exist
    And "Eve Authorised" "table_row" should exist
    And "Bea Authorised" "table_row" should not exist
    And I click on "Clear: Status" "button" in the "region-main" "region"
    And "Bea Authorised" "table_row" should exist
    And I set the field "Search people" to "Bea"
    And I wait until "Ada Authorised" "table_row" does not exist
    And "Bea Authorised" "table_row" should exist
    And I click on "Status" "button" in the "region-main" "region"
    And I click on "Active" "checkbox" in the "[data-menu=status]" "css_element"
    And I should see "No results"
    And I click on "Clear filters" "button" in the "[data-region=empty]" "css_element"
    And "Ada Authorised" "table_row" should exist
    And "Bea Authorised" "table_row" should exist

  Scenario: The users without permission are filtered and searched
    Given the following "local_delegateaccount > delegations" exist:
      | user | account | timestart   |
      | fay  | tom     | ##-1 day##  |
      | gil  | tia     | ##+3 days## |
    And the following "permission overrides" exist:
      | capability                | permission | role       | contextlevel | reference |
      | local/delegateaccount:use | Prohibit   | formeruser | System       |           |
    And I log in as "admin"
    And I change window size to "large"
    And I visit "/local/delegateaccount/pages/manage.php?tab=historical"
    And "Gil Former" "table_row" should exist
    When I click on "Status" "button" in the "region-main" "region"
    And I click on "Active" "checkbox" in the "[data-menu=status]" "css_element"
    Then I wait until "Gil Former" "table_row" does not exist
    And "Fay Former" "table_row" should exist
    And I click on "[data-region=filters] [data-action=clearfilters]" "css_element"
    And "Gil Former" "table_row" should exist
    And I set the field "Search people" to "Gil"
    And I wait until "Fay Former" "table_row" does not exist
    And "Gil Former" "table_row" should exist
    And I set the field "Search people" to "nobody"
    And I should see "No results"

  Scenario: Every delegation is filtered by status and by search
    Given the following "local_delegateaccount > delegations" exist:
      | user | account | timestart   | timeend    |
      | ada  | tom     | ##-1 day##  | 0          |
      | bea  | tia     | ##+3 days## | 0          |
      | cal  | tom     | ##-3 days## | ##-1 day## |
      | dan  | uma     | ##-1 day##  | 0          |
    And the following "local_delegateaccount > revocations" exist:
      | user | account |
      | dan  | uma     |
    And I log in as "admin"
    And I change window size to "large"
    And I visit "/local/delegateaccount/pages/manage.php?tab=delegations"
    And "Ada Authorised" "table_row" should exist
    And "Bea Authorised" "table_row" should not exist
    And "Cal Authorised" "table_row" should not exist
    And "Dan Authorised" "table_row" should not exist
    When I click on "Status" "button" in the "region-main" "region"
    And I click on "Scheduled" "checkbox" in the "[data-menu=status]" "css_element"
    Then "Bea Authorised" "table_row" should exist
    And "Ada Authorised" "table_row" should exist
    And I click on "Active" "checkbox" in the "[data-menu=status]" "css_element"
    And I wait until "Ada Authorised" "table_row" does not exist
    And I click on "Scheduled" "checkbox" in the "[data-menu=status]" "css_element"
    And I click on "Expired" "checkbox" in the "[data-menu=status]" "css_element"
    And I wait until "Bea Authorised" "table_row" does not exist
    And "Cal Authorised" "table_row" should exist
    And I click on "Expired" "checkbox" in the "[data-menu=status]" "css_element"
    And I click on "Revoked" "checkbox" in the "[data-menu=status]" "css_element"
    And I wait until "Cal Authorised" "table_row" does not exist
    And "Dan Authorised" "table_row" should exist
    And I click on "Clear: Status" "button" in the "region-main" "region"
    And "Ada Authorised" "table_row" should exist
    And "Bea Authorised" "table_row" should exist
    And "Cal Authorised" "table_row" should exist
    And I set the field "Search people and accounts" to "Tom Target"
    And I wait until "Bea Authorised" "table_row" does not exist
    And "Ada Authorised" "table_row" should exist
    And "Cal Authorised" "table_row" should exist
    And I click on "Status" "button" in the "region-main" "region"
    And I click on "Expired" "checkbox" in the "[data-menu=status]" "css_element"
    And I wait until "Ada Authorised" "table_row" does not exist
    And "Cal Authorised" "table_row" should exist
    And I set the field "Search people and accounts" to "nobody"
    And I should see "No results"
    And I click on "Clear filters" "button" in the "[data-region=empty]" "css_element"
    And "Ada Authorised" "table_row" should exist
    And "Dan Authorised" "table_row" should exist

  Scenario: The delegations of one person are filtered by status and by search
    Given the following "local_delegateaccount > delegations" exist:
      | user | account | timestart   | timeend    |
      | ada  | tom     | ##-1 day##  | 0          |
      | ada  | tia     | ##+3 days## | 0          |
      | ada  | tam     | ##-3 days## | ##-1 day## |
      | ada  | uma     | ##-1 day##  | 0          |
    And the following "local_delegateaccount > revocations" exist:
      | user | account |
      | ada  | uma     |
    And I log in as "admin"
    And I change window size to "large"
    And I visit "/local/delegateaccount/pages/manage.php"
    And I click on "Ada Authorised" "link" in the "Ada Authorised" "table_row"
    And "Tom Target" "table_row" should exist
    And "Tia Target" "table_row" should not exist
    When I click on "Status" "button" in the "region-main" "region"
    And I click on "Scheduled" "checkbox" in the "[data-menu=status]" "css_element"
    Then "Tia Target" "table_row" should exist
    And I click on "Expired" "checkbox" in the "[data-menu=status]" "css_element"
    And "Tam Target" "table_row" should exist
    And I click on "Revoked" "checkbox" in the "[data-menu=status]" "css_element"
    And "Uma Target" "table_row" should exist
    And I click on "Active" "checkbox" in the "[data-menu=status]" "css_element"
    And I wait until "Tom Target" "table_row" does not exist
    And I click on "Clear: Status" "button" in the "region-main" "region"
    And "Tom Target" "table_row" should exist
    And I set the field "Search accounts" to "Tia"
    And I wait until "Tom Target" "table_row" does not exist
    And "Tia Target" "table_row" should exist
    And I click on "Status" "button" in the "region-main" "region"
    And I click on "Active" "checkbox" in the "[data-menu=status]" "css_element"
    And I should see "No results"
    And I click on "Clear filters" "button" in the "[data-region=empty]" "css_element"
    And "Tom Target" "table_row" should exist
    And "Uma Target" "table_row" should exist

  Scenario: An authorised user searches their accounts
    Given the following "local_delegateaccount > delegations" exist:
      | user | account |
      | ada  | tom     |
      | ada  | tia     |
    And I log in as "ada"
    And I visit "/local/delegateaccount/pages/accounts.php"
    And I click on "Skip tour" "button"
    When I set the field "Search accounts" to "Tom"
    Then I wait until "//ul[@data-region='account-cards']/li[contains(., 'Tia Target')]" "xpath_element" does not exist
    And I should see "Tom Target" in the "[data-region=account-cards]" "css_element"
    And I set the field "Search accounts" to "nobody"
    And I should see "No results"
    And I click on "Clear filters" "button" in the "[data-region=empty]" "css_element"
    And I should see "Tom Target" in the "[data-region=account-cards]" "css_element"
    And I should see "Tia Target" in the "[data-region=account-cards]" "css_element"

  Scenario: The activity of a delegation is filtered by search and by date
    Given the following "local_delegateaccount > delegations" exist:
      | user | account |
      | ada  | tom     |
    And the following "courses" exist:
      | fullname | shortname |
      | Course 1 | C1        |
    And the following "course enrolments" exist:
      | user | course | role    |
      | tom  | C1     | student |
    And I log in as "ada"
    And I follow "Delegated accounts" in the user menu
    And I click on "Tom Target" "link" in the "#carousel-item-delegatedaccounts" "css_element"
    And I should see "You are logged in as Tom Target"
    And I am on "Course 1" course homepage
    And I visit "/user/profile.php"
    And I log out
    And I log in as "admin"
    And I change window size to "large"
    And I visit "/local/delegateaccount/pages/manage.php"
    And I click on "Ada Authorised" "link" in the "Ada Authorised" "table_row"
    And I click on "View the activity of Ada Authorised as Tom Target" "link" in the "Tom Target" "table_row"
    And "Course viewed" "table_row" should exist
    And "User profile viewed" "table_row" should exist
    When I set the field "Search events" to "profile"
    Then I wait until "Course viewed" "table_row" does not exist
    And "User profile viewed" "table_row" should exist
    And I click on "Date" "button" in the "region-main" "region"
    And I click on "Today" "button" in the "[data-menu=date]" "css_element"
    And "User profile viewed" "table_row" should exist
    And "Course viewed" "table_row" should not exist
    And I set the field "Search events" to "nothingmatchesthis"
    And I should see "No results"
    And I click on "Clear filters" "button" in the "[data-region=empty]" "css_element"
    And "Course viewed" "table_row" should exist
    And "User profile viewed" "table_row" should exist
    And I click on "Date" "button" in the "region-main" "region"
    And I click on "Today" "button" in the "[data-menu=date]" "css_element"
    And I click on "Clear: Date" "button" in the "region-main" "region"
    And "Course viewed" "table_row" should exist
