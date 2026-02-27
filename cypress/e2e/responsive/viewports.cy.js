/// <reference types="cypress" />

describe('Responsive — Viewports', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  context('Mobile (375x667)', () => {
    beforeEach(() => {
      cy.viewport(375, 667);
    });

    it('should show mobile menu button', () => {
      cy.get('[data-testid="mobile-menu-toggle"]').should('be.visible');
      cy.get('[data-testid="desktop-nav"]').should('not.be.visible');
    });

    it('should open and close mobile menu', () => {
      cy.get('[data-testid="mobile-menu-toggle"]').click();
      cy.get('[data-testid="mobile-menu"]').should('be.visible');
      cy.get('[data-testid="mobile-menu-close"]').click();
      cy.get('[data-testid="mobile-menu"]').should('not.be.visible');
    });
  });

  context('Tablet (768x1024)', () => {
    beforeEach(() => {
      cy.viewport(768, 1024);
    });

    it('should adapt layout for tablet', () => {
      cy.get('[data-testid="content-grid"]')
        .should('have.css', 'grid-template-columns');
    });
  });

  context('Desktop (1280x720)', () => {
    beforeEach(() => {
      cy.viewport(1280, 720);
    });

    it('should show desktop navigation', () => {
      cy.get('[data-testid="desktop-nav"]').should('be.visible');
      cy.get('[data-testid="mobile-menu-toggle"]').should('not.be.visible');
    });
  });
});
