# QA Showcase — Cypress E2E Test Suite

<div align="center">

![QA Showcase](https://img.shields.io/badge/QA%20Showcase-Test%20Automation-17202C?style=for-the-badge&logo=cypress&logoColor=white)

**A well-documented Cypress E2E test suite with CI pipeline, artifact capture (screenshots/videos), and professional QA practices.**

[![CI](https://github.com/leolunardelli/qa-showcase/actions/workflows/ci.yml/badge.svg)](https://github.com/leolunardelli/qa-showcase/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg?style=flat-square)](LICENSE)

[![Cypress](https://img.shields.io/badge/Cypress-13-17202C?style=flat-square&logo=cypress)](https://www.cypress.io/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![GitHub Actions](https://img.shields.io/badge/CI-GitHub%20Actions-2088FF?style=flat-square&logo=githubactions&logoColor=white)](https://github.com/features/actions)

</div>

---

## Objective

Demonstrate professional QA skills through a comprehensive Cypress test suite against a real web application. This project covers test planning, execution, CI integration, and artifact management — the kind of work a QA engineer does daily.

---

## What's Tested

This suite automates E2E tests for a sample e-commerce/todo application covering:

| Category | Tests | Description |
|----------|-------|-------------|
| **Authentication** | 5 | Login, logout, invalid credentials, session persistence |
| **CRUD Operations** | 8 | Create, read, update, delete items |
| **Form Validation** | 6 | Required fields, format validation, error messages |
| **Navigation** | 4 | Page transitions, breadcrumbs, deep links |
| **Responsive** | 3 | Mobile, tablet, desktop viewports |
| **API Intercepts** | 4 | Mock API responses, loading states, error handling |
| **Accessibility** | 3 | Keyboard navigation, ARIA labels, focus management |
| **Total** | **33** | — |

---

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| **Cypress 13** | E2E test framework |
| **JavaScript ES6+** | Test scripts |
| **Mochawesome** | HTML test report generation |
| **GitHub Actions** | CI pipeline with artifact upload |
| **cypress-axe** | Accessibility testing |

---

## Demo — CI Artifacts

Every CI run produces:
- 📸 **Screenshots** — auto-captured on test failure
- 🎥 **Videos** — full test run recordings
- 📊 **HTML Report** — Mochawesome test report

> Check the [Actions tab](https://github.com/leolunardelli/qa-showcase/actions) for the latest run artifacts.

---

## Getting Started

### Prerequisites

- Node.js >= 18
- npm >= 9

### Installation

```bash
git clone https://github.com/leolunardelli/qa-showcase.git
cd qa-showcase
npm install
```

### Running Tests

```bash
# Interactive mode (Cypress Test Runner)
npx cypress open

# Headless mode (CI-like)
npx cypress run

# Run specific spec file
npx cypress run --spec "cypress/e2e/auth/*.cy.js"

# Generate HTML report
npm run test:report
```

---

## Project Structure

```
qa-showcase/
├── cypress/
│   ├── e2e/
│   │   ├── auth/
│   │   │   ├── login.cy.js
│   │   │   ├── logout.cy.js
│   │   │   └── session.cy.js
│   │   ├── crud/
│   │   │   ├── create-item.cy.js
│   │   │   ├── read-items.cy.js
│   │   │   ├── update-item.cy.js
│   │   │   └── delete-item.cy.js
│   │   ├── forms/
│   │   │   ├── validation.cy.js
│   │   │   └── error-states.cy.js
│   │   ├── navigation/
│   │   │   └── page-transitions.cy.js
│   │   ├── responsive/
│   │   │   └── viewports.cy.js
│   │   ├── api/
│   │   │   └── intercepts.cy.js
│   │   └── accessibility/
│   │       └── a11y.cy.js
│   ├── fixtures/
│   │   ├── users.json
│   │   ├── items.json
│   │   └── api-responses.json
│   ├── support/
│   │   ├── commands.js
│   │   ├── e2e.js
│   │   └── helpers.js
│   ├── screenshots/            # Auto-generated
│   └── videos/                 # Auto-generated
├── reports/                    # Mochawesome HTML reports
├── .github/
│   ├── workflows/ci.yml
│   ├── dependabot.yml
│   └── workflows/codeql.yml
├── cypress.config.js
├── package.json
├── LICENSE
├── CHANGELOG.md
└── README.md
```

---

## CI Pipeline

```yaml
# Trigger: push to main, PRs
# Steps: install → run tests → upload artifacts → generate report
```

```
┌──────────┐     ┌──────────────┐     ┌──────────────────┐     ┌────────────┐
│ npm ci   │────▶│ cypress run  │────▶│ Upload artifacts │────▶│ HTML Report│
└──────────┘     └──────────────┘     └──────────────────┘     └────────────┘
                                       (screenshots/videos)
```

---

## Test Writing Conventions

- **File naming:** `feature-name.cy.js`
- **Describe blocks:** organized by feature area
- **Custom commands:** reusable login, data setup in `support/commands.js`
- **Fixtures:** external test data in JSON files
- **Selectors:** `data-testid` attributes preferred over CSS classes
- **API mocking:** `cy.intercept()` for predictable test data

---

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for release history.

---

## Author

**Leonardo Lunardelli** — QA & Frontend Developer

- [GitHub](https://github.com/leolunardelli)
- [LinkedIn](https://linkedin.com/in/leolunardelli)

## License

[MIT](LICENSE)
