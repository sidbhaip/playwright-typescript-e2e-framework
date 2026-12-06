# Playwright + TypeScript E2E Automation Framework

[![Playwright](https://img.shields.io/badge/Playwright-E2E%20Testing-2EAD33?logo=playwright&logoColor=white)](https://playwright.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![GitHub Actions](https://img.shields.io/badge/CI-GitHub%20Actions-2088FF?logo=githubactions&logoColor=white)](https://github.com/features/actions)
[![License](https://img.shields.io/badge/License-MIT-lightgrey.svg)](LICENSE)

A maintainable end-to-end test automation framework built with **Playwright and TypeScript**, targeting the SauceDemo web application (`https://www.saucedemo.com`). The project demonstrates practical framework design, reusable abstractions, typed test fixtures, data-driven validation, cross-browser execution, and CI automation.

## Project overview

This repository is structured as a portfolio-quality example of how a QA Automation Engineer can organize and scale browser-based E2E coverage. It currently covers authentication, inventory/cart behavior, and the customer checkout journey.

## Tech stack

- **Playwright Test** — browser automation, assertions, fixtures, and reporting
- **TypeScript** — strict typing and maintainable test code
- **Chromium and Firefox** — cross-browser coverage
- **GitHub Actions** — automated CI execution on pushes and pull requests targeting `main`
- **HTML Reporter** — browsable execution report, uploaded as a workflow artifact

## Folder structure

```text
playwright-typescript-e2e-framework/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── fixtures/
│   └── baseTest.ts
├── pages/
│   ├── InventoryPage.ts
│   └── LoginPage.ts
├── test-data/
│   └── credentials.json
├── tests/
│   ├── checkout.spec.ts
│   └── login.spec.ts
├── .gitignore
├── package.json
├── playwright.config.ts
├── README.md
└── tsconfig.json
```

## Framework features

### Page Object Model (POM)
Page-specific locators and user actions are encapsulated in `LoginPage` and `InventoryPage`. Tests focus on behavior rather than low-level selectors.

### Custom Playwright Fixtures
`fixtures/baseTest.ts` extends Playwright's built-in test object and injects typed `loginPage` and authenticated `inventoryPage` objects into test functions.

### Data-driven testing
Valid and invalid login scenarios are maintained in `test-data/credentials.json` and consumed by the login test suite. Checkout data is also centralized.

### Cross-browser execution
The Playwright configuration defines Chromium and Firefox projects, parallel execution, retries in CI, trace retention on failure, and screenshots on failure.

### GitHub Actions CI/CD
The workflow runs for pushes and pull requests targeting `main` (and can be started manually). It installs Node.js and browser dependencies, executes the suite, and uploads the HTML report even when tests fail.

## Prerequisites

- Node.js 22 (or a current supported LTS release)
- npm
- Git

Node.js and npm are required to **run** the tests. They are not required to download, extract, inspect, or upload this source project to GitHub.

## Setup

```bash
git clone https://github.com/<your-username>/playwright-typescript-e2e-framework.git
cd playwright-typescript-e2e-framework
npm install
npx playwright install chromium firefox
```

## Execute tests

```bash
# Run all configured browser projects headlessly
npm test

# Run tests with a visible browser
npm run test:headed

# Open the most recently generated HTML report
npm run report
```

Run an individual suite:

```bash
npx playwright test tests/login.spec.ts
npx playwright test tests/checkout.spec.ts
```

Run only one browser project:

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
```

## CI report

After a GitHub Actions run, open the workflow run and download the `playwright-html-report` artifact. On failures, the `playwright-test-results` artifact is also uploaded and may contain traces and diagnostic output.

## Test coverage

- Successful login with a standard user
- Invalid username/password combinations
- Required username and password validation
- Add-to-cart and cart badge behavior
- Checkout information validation
- Successful end-to-end checkout

## Engineering notes

- Locators prefer SauceDemo's stable `data-test` attributes through Playwright's `getByTestId`.
- Tests are isolated and use independent browser contexts provided by Playwright Test.
- Credentials in this demo are public SauceDemo sample credentials, not private secrets. For a real application, use CI secrets or environment variables for sensitive test data.
- The sample suite is designed for the public demo environment; external availability and application changes can affect results.

## Suggested portfolio extensions

1. Add sorting and product-removal coverage.
2. Add API setup/teardown tests and schema validation.
3. Add accessibility checks with `@axe-core/playwright`.
4. Add environment-specific configuration and secret-backed test accounts.
5. Add test tagging, sharding, and a richer Allure reporting pipeline.

---

**Author:** QA Automation Engineer  
**Focus:** Playwright | TypeScript | Selenium | API Testing | CI/CD
