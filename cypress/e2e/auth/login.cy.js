/// <reference types="cypress" />

describe('Authentication — Login', () => {
  beforeEach(() => {
    cy.visit('/login');
  });

  it('should display the login form', () => {
    cy.get('[data-testid="email-input"]').should('be.visible');
    cy.get('[data-testid="password-input"]').should('be.visible');
    cy.get('[data-testid="login-button"]').should('be.visible');
  });

  it('should login with valid credentials', () => {
    cy.fixture('users').then((users) => {
      const { email, password } = users.validUser;
      cy.get('[data-testid="email-input"]').type(email);
      cy.get('[data-testid="password-input"]').type(password);
      cy.get('[data-testid="login-button"]').click();
      cy.url().should('include', '/dashboard');
      cy.get('[data-testid="user-greeting"]').should('contain', 'Welcome');
    });
  });

  it('should show error with invalid credentials', () => {
    cy.get('[data-testid="email-input"]').type('wrong@email.com');
    cy.get('[data-testid="password-input"]').type('wrongpassword');
    cy.get('[data-testid="login-button"]').click();
    cy.get('[data-testid="error-message"]')
      .should('be.visible')
      .and('contain', 'Invalid');
  });

  it('should show validation error for empty fields', () => {
    cy.get('[data-testid="login-button"]').click();
    cy.get('[data-testid="email-error"]').should('be.visible');
    cy.get('[data-testid="password-error"]').should('be.visible');
  });

  it('should show validation error for invalid email format', () => {
    cy.get('[data-testid="email-input"]').type('not-an-email');
    cy.get('[data-testid="login-button"]').click();
    cy.get('[data-testid="email-error"]')
      .should('be.visible')
      .and('contain', 'valid email');
  });
});
