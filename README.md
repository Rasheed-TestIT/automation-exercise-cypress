# Automation Exercise — Cypress Test Automation

A Cypress test automation suite built as a companion to my [manual testing lifecycle project](https://github.com/Rasheed-TestIT/automation-exercise-manual-testing) against [automationexercise.com](https://automationexercise.com).

## Why this exists

The manual project proved I can plan, execute, and triage a testing effort end-to-end. This project automates the same core user journeys, and includes a dedicated **defect regression suite** that encodes real bugs found during manual testing as executable checks — a failing test here means the bug is still present; a passing test would mean it's been fixed.

## Test coverage

| File                         | Covers                                                                                                     |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `01-registration.cy.js`      | New user registration, empty required fields, invalid email format                                         |
| `02-login.cy.js`             | Valid login, incorrect credentials, logout + back-button session check                                     |
| `03-cart.cy.js`              | Adding a product to cart, empty-cart state                                                                 |
| `04-checkout.cy.js`          | Proceeding to checkout, full order placement with dummy payment                                            |
| `05-defect-regression.cy.js` | DEF-006 (cart shows no total) and DEF-005 (quantity control is disabled) — both from the manual Defect Log |

12 tests total — 10 passing, 2 correctly and consistently failing against known, unresolved defects on the live site.

## A real debugging story

Building the login flow surfaced a genuine, reproducible session bug in how the site handles login state during automated navigation — the navbar would confirm "Logged in as" immediately after login, but a subsequent page action would silently lose that session, even with a valid session cookie present. Diagnosing it took checking browser cookies directly, ruling out a timing race, and ultimately rebuilding the login command around Cypress's `cy.session()` API with a `validate` step, rather than hand-rolling session detection. That fix, and the reasoning behind it, is documented in the `login` command in `cypress/support/commands.js`.

## Getting started

```bash
npm install
npx cypress open
```

Requires Node.js 18+.

## Custom commands

- `registerNewUser(userData)` — full signup flow with a timestamped, always-unique email
- `login(email, password)` — session-cached login using `cy.session()`, with built-in re-validation
- `addProductToCartByIndex(index)` — adds the product at a given position on the Products page to the cart

## Tech stack

Cypress · JavaScript

## About me

Rasheed Ayokanmi — ISTQB-certified Software Test Analyst. [LinkedIn](https://www.linkedin.com/in/rasheed-ayokanmi-39651ba6) · [Email](mailto:ayokanmirasheed@gmail.com)
