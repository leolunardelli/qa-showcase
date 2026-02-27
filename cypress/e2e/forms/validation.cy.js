/// <reference types="cypress" />

describe('Form Validation', () => {
  beforeEach(() => {
    cy.fixture('users').then((users) => {
      cy.login(users.validUser.email, users.validUser.password);
    });
    cy.visit('/items/new');
  });

  it('should require name field', () => {
    cy.get('[data-testid="submit-button"]').click();
    cy.get('[data-testid="name-error"]')
      .should('be.visible')
      .and('contain', 'required');
  });

  it('should validate amount is a positive number', () => {
    cy.get('[data-testid="item-amount"]').type('-5');
    cy.get('[data-testid="submit-button"]').click();
    cy.get('[data-testid="amount-error"]')
      .should('be.visible')
      .and('contain', 'positive');
  });

  it('should validate email format', () => {
    cy.get('[data-testid="item-email"]').type('invalid-email');
    cy.get('[data-testid="submit-button"]').click();
    cy.get('[data-testid="email-error"]')
      .should('be.visible')
      .and('contain', 'valid');
  });

  it('should limit description length', () => {
    const longText = 'a'.repeat(501);
    cy.get('[data-testid="item-description"]').type(longText);
    cy.get('[data-testid="char-counter"]').should('contain', '500');
  });

  it('should show success state on valid submission', () => {
    cy.fixture('items').then((items) => {
      const item = items.newItem;
      cy.get('[data-testid="item-name"]').type(item.name);
      cy.get('[data-testid="item-amount"]').type(item.amount);
      cy.get('[data-testid="submit-button"]').click();
      cy.get('[data-testid="success-toast"]').should('be.visible');
    });
  });

  it('should clear errors when user starts typing', () => {
    cy.get('[data-testid="submit-button"]').click();
    cy.get('[data-testid="name-error"]').should('be.visible');
    cy.get('[data-testid="item-name"]').type('a');
    cy.get('[data-testid="name-error"]').should('not.exist');
  });
});
