/// <reference types="cypress" />

describe('CRUD — Read Items', () => {
  beforeEach(() => {
    cy.fixture('users').then((users) => {
      cy.login(users.validUser.email, users.validUser.password);
    });
    cy.visit('/items');
  });

  it('should display items list', () => {
    cy.get('[data-testid="items-list"]').should('be.visible');
    cy.get('[data-testid="item-card"]').should('have.length.greaterThan', 0);
  });

  it('should show item details on click', () => {
    cy.get('[data-testid="item-card"]').first().click();
    cy.get('[data-testid="item-detail"]').should('be.visible');
    cy.get('[data-testid="item-detail-name"]').should('not.be.empty');
  });

  it('should filter items by category', () => {
    cy.get('[data-testid="category-filter"]').select('Electronics');
    cy.get('[data-testid="item-card"]').each(($card) => {
      cy.wrap($card).find('[data-testid="item-category"]').should('contain', 'Electronics');
    });
  });

  it('should search items by name', () => {
    cy.get('[data-testid="search-input"]').type('test item');
    cy.get('[data-testid="item-card"]').should('have.length.greaterThan', 0);
    cy.get('[data-testid="item-card"]').first().should('contain', 'test item');
  });
});
