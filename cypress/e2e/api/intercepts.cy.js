/// <reference types="cypress" />

describe('API Intercepts', () => {
  beforeEach(() => {
    cy.fixture('users').then((users) => {
      cy.login(users.validUser.email, users.validUser.password);
    });
  });

  it('should show loading state while fetching items', () => {
    cy.intercept('GET', '/api/items', (req) => {
      req.reply({
        delay: 2000,
        fixture: 'api-responses.json',
      });
    }).as('getItems');

    cy.visit('/items');
    cy.get('[data-testid="loading-spinner"]').should('be.visible');
    cy.wait('@getItems');
    cy.get('[data-testid="loading-spinner"]').should('not.exist');
    cy.get('[data-testid="items-list"]').should('be.visible');
  });

  it('should handle API error gracefully', () => {
    cy.intercept('GET', '/api/items', {
      statusCode: 500,
      body: { error: 'Internal Server Error' },
    }).as('getItemsError');

    cy.visit('/items');
    cy.wait('@getItemsError');
    cy.get('[data-testid="error-state"]')
      .should('be.visible')
      .and('contain', 'Something went wrong');
  });

  it('should handle empty response', () => {
    cy.intercept('GET', '/api/items', {
      statusCode: 200,
      body: [],
    }).as('getEmptyItems');

    cy.visit('/items');
    cy.wait('@getEmptyItems');
    cy.get('[data-testid="empty-state"]')
      .should('be.visible')
      .and('contain', 'No items');
  });

  it('should send correct payload on item creation', () => {
    cy.intercept('POST', '/api/items', (req) => {
      expect(req.body).to.have.property('name');
      expect(req.body).to.have.property('amount');
      req.reply({ statusCode: 201, body: { id: 1, ...req.body } });
    }).as('createItem');

    cy.visit('/items/new');
    cy.get('[data-testid="item-name"]').type('Test Item');
    cy.get('[data-testid="item-amount"]').type('99.99');
    cy.get('[data-testid="submit-button"]').click();
    cy.wait('@createItem');
    cy.get('[data-testid="success-toast"]').should('be.visible');
  });
});
