/// <reference types="cypress" />

describe('CRUD — Create Item', () => {
  beforeEach(() => {
    cy.fixture('users').then((users) => {
      cy.login(users.validUser.email, users.validUser.password);
    });
    cy.visit('/items');
  });

  it('should create a new item with all fields', () => {
    cy.fixture('items').then((items) => {
      const newItem = items.newItem;
      cy.get('[data-testid="add-item-button"]').click();
      cy.get('[data-testid="item-name"]').type(newItem.name);
      cy.get('[data-testid="item-description"]').type(newItem.description);
      cy.get('[data-testid="item-category"]').select(newItem.category);
      cy.get('[data-testid="item-amount"]').type(newItem.amount);
      cy.get('[data-testid="submit-button"]').click();

      cy.get('[data-testid="success-toast"]').should('be.visible');
      cy.get('[data-testid="items-list"]').should('contain', newItem.name);
    });
  });

  it('should show validation errors for empty required fields', () => {
    cy.get('[data-testid="add-item-button"]').click();
    cy.get('[data-testid="submit-button"]').click();
    cy.get('[data-testid="name-error"]').should('be.visible');
  });

  it('should not create duplicate items', () => {
    cy.fixture('items').then((items) => {
      const existingItem = items.existingItem;
      cy.get('[data-testid="add-item-button"]').click();
      cy.get('[data-testid="item-name"]').type(existingItem.name);
      cy.get('[data-testid="submit-button"]').click();
      cy.get('[data-testid="error-message"]').should('contain', 'already exists');
    });
  });
});
