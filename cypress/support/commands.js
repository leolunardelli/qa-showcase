// ***********************************************
// Custom commands for reusable test actions
// ***********************************************

/**
 * Login command - reusable authentication
 * @example cy.login('user@example.com', 'password123')
 */
Cypress.Commands.add('login', (email, password) => {
  cy.session([email, password], () => {
    cy.visit('/login');
    cy.get('[data-testid="email-input"]').type(email);
    cy.get('[data-testid="password-input"]').type(password);
    cy.get('[data-testid="login-button"]').click();
    cy.url().should('not.include', '/login');
  });
});

/**
 * Check accessibility with axe-core
 * @example cy.checkA11y()
 */
Cypress.Commands.add('checkA11y', (context, options) => {
  cy.injectAxe();
  cy.checkA11y(context, options);
});

/**
 * Wait for API response
 * @example cy.waitForApi('/api/items')
 */
Cypress.Commands.add('waitForApi', (url) => {
  cy.intercept(url).as('apiCall');
  cy.wait('@apiCall');
});
