/// <reference types="cypress" />

describe('Authentication — Logout', () => {
  beforeEach(() => {
    cy.fixture('users').then((users) => {
      cy.login(users.validUser.email, users.validUser.password);
    });
    cy.visit('/dashboard');
  });

  it('should logout successfully', () => {
    cy.get('[data-testid="user-menu"]').click();
    cy.get('[data-testid="logout-button"]').click();
    cy.url().should('include', '/login');
  });

  it('should not access protected pages after logout', () => {
    cy.get('[data-testid="user-menu"]').click();
    cy.get('[data-testid="logout-button"]').click();
    cy.visit('/dashboard');
    cy.url().should('include', '/login');
  });
});
