# Automated Testing with JavaScript

A practical project created during the **EPAM Automated Testing Training**, focused on learning and applying JavaScript-based test automation techniques.

The repository demonstrates different approaches to software testing, from unit testing to browser automation, Page Object Model architecture, and Behavior-Driven Development.

## Technologies & Tools

| Category | Technologies |
|---|---|
| Language | JavaScript, Node.js |
| Version Control | Git, GitHub |
| Unit Testing | Mocha, Chai |
| Test Reporting | Mochawesome, Allure, Spec Reporter |
| Code Coverage | c8 |
| Code Quality | ESLint, Airbnb JavaScript Style Guide |
| UI Automation | WebdriverIO |
| BDD | Cucumber.js, Gherkin |
| Browser Testing | Chrome, Firefox |

## Testing Practices & Concepts

- **Unit Testing** – testing individual functions and methods, including positive and negative scenarios.
- **Code Coverage** – measuring statement, branch, function, and line coverage.
- **UI Test Automation** – automating browser interactions using WebdriverIO.
- **Cross-Browser Testing** – executing automated tests in Chrome and Firefox.
- **Locator Strategies** – working with CSS selectors, XPath, and ID selectors.
- **Page Object Model (POM)** – separating page elements and interactions from test logic to improve maintainability and reusability.
- **Behavior-Driven Development (BDD)** – writing readable test scenarios using Gherkin and Cucumber.
- **Data-Driven Testing** – using Scenario Outlines and Examples tables.
- **Test Reporting** – generating test execution reports and capturing screenshots on failures.
- **Git Branching & Pull Requests** – organizing tasks into separate branches and submitting changes through pull requests.

## Repository Structure

The repository contains separate branches for different training tasks:

| Branch | Focus |
|---|---|
| `main` | Main repository |
| `unit-tests` | Unit testing with Mocha and Chai |
| `ui-tests` | UI automation fundamentals with WebdriverIO |
| `ui-tests-pom` | Page Object Model implementation |
| `ui-tests-bdd` | BDD integration with Cucumber.js |
| `api-tests` | API testing branch |

## Practical Tasks

### Practical Task 1 – Introduction to Automation Testing
- Set up the JavaScript development environment.
- Initialized the GitHub repository.
- Configured `package.json` and `.gitignore`.

### Practical Task 2 – Unit Testing Framework
- Implemented unit tests for the `NumbersValidator` class.
- Used Mocha, Chai, and Mochawesome.
- Configured c8 for code coverage.
- Applied ESLint with the Airbnb Base style guide.
- Achieved **100% code coverage** across statements, branches, functions, and lines, with 14 passing tests.

### Practical Task 3 – WebdriverIO Fundamentals
- Created automated UI tests for the EPAM website.
- Implemented five test scenarios across three pages.
- Used CSS, XPath, and ID selectors.
- Executed tests in Chrome and Firefox, with 10 successful test executions.
- Configured automatic screenshots on test failures and test reporting.

### Practical Task 4 – Page Object Model & BDD
- Refactored UI tests using the Page Object Model design pattern.
- Introduced `BasePage`, `HomePage`, and `CareersPage` classes.
- Integrated Cucumber.js with WebdriverIO.
- Created Gherkin feature files and separate step definitions.
- Implemented Scenario Outlines with Examples for data-driven testing.
- Integrated Allure reporting and global hooks.

## Learning Outcomes

Through these practical tasks, I gained hands-on experience with JavaScript test automation, test framework configuration, browser automation, test architecture, reporting, and version control workflows.

---

*Created as part of the EPAM Automated Testing Training – 2026.*
