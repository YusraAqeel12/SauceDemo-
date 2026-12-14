# SauceDemo E-commerce Automation Testing

## Project Overview

This project is an end-to-end web automation testing project developed using Playwright with JavaScript.

The purpose of this project is to automate and validate the main user workflows of an e-commerce application, including user authentication, product selection, shopping cart operations, and checkout.

## Technologies Used

- JavaScript
- Playwright Test
- Node.js
- Visual Studio Code
- Git and GitHub
- Page Object Model (POM)

## Project Structure

```text
Project 1/
│
├── pages/
│   ├── LoginPage.js
│   ├── HomePage.js
│   └── CheckoutPage.js
│
├── tests/
│   ├── login.spec.js
│   ├── homepage.spec.js
│   └── checkout.spec.js
│
├── playwright.config.js
├── package.json
├── .gitignore
└── README.md
```

## Test Scenarios

### 1. Login Testing
- Verify successful login with valid credentials.
- Verify error handling with invalid credentials.

### 2. Homepage Testing
- Verify product selection.
- Add products to the shopping cart.
- Verify cart item count.
- Navigate to checkout.

### 3. Checkout Testing
- Enter customer information.
- Validate checkout form fields.
- Complete the checkout process.
- Verify successful order confirmation.

## Framework Design

This project follows the Page Object Model (POM) design pattern.

- **Pages:** Store reusable locators and page interaction methods.
- **Tests:** Contain test scenarios and assertions.
- **Configuration:** Manages Playwright test settings.

## Installation and Setup

Clone the repository:

```bash
git clone https://github.com/YusraAqeel12/SauceDemo-.git
```

Navigate to the project directory:

```bash
cd "Project 1"
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Running Tests

Run all tests:

```bash
npx playwright test
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Run a specific test file:

```bash
npx playwright test tests/login.spec.js
```

View the HTML test report:

```bash
npx playwright show-report
```

## Test Assertions

Playwright assertions are used to validate:

- Successful login and page navigation.
- Product visibility and cart count.
- Checkout form values.
- Successful order completion.

## Learning Outcomes

Through this project, I have practised:

- Writing automated test scripts using Playwright.
- Working with locators and browser interactions.
- Implementing the Page Object Model.
- Using hooks such as `beforeEach()`.
- Writing assertions with Playwright's `expect()`.
- Debugging test failures.
- Managing project versions using Git and GitHub.

## Repository

GitHub: https://github.com/YusraAqeel12/SauceDemo-

## Author

Yusra Aqeel
