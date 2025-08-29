describe('Accessibility Features', () => {
  beforeEach(() => {
    cy.rateLimitWait(2000);
    cy.visit('/');
  });

  it('should have proper semantic HTML structure', () => {
    cy.get('h1').should('exist').and('contain', 'Gazer');
    cy.get('header h1').should('have.length', 1);

    cy.get('main').should('exist').and('have.attr', 'id', 'main-content');

    cy.get('header').should('exist');
    cy.get('footer').should('exist');
  });

  it('should have skip navigation link', () => {
    cy.get('a').contains('Skip to main content').should('exist');

    cy.get('a').contains('Skip to main content').focus();
    cy.focused().should('contain', 'Skip to main content');

    cy.get('a').contains('Skip to main content').click();
    cy.focused().should('have.attr', 'id', 'main-content');
  });

  it('should have proper ARIA labels and roles', () => {
    cy.get('[role="tablist"]').should('exist');
    cy.get('[role="tab"]').should('have.length.at.least', 2);
    cy.get('[role="tab"]').each($tab => {
      cy.wrap($tab).should('have.attr', 'aria-selected');
    });

    cy.get('select').should('have.attr', 'aria-label');

    cy.get('[role="radiogroup"]').should('exist');
    cy.get('[role="radiogroup"]').should('have.attr', 'aria-label');

    cy.get('article', { timeout: 15000 }).should('exist');
    cy.get('article').first().should('have.attr', 'aria-labelledby');
  });

  it('should support keyboard navigation', () => {
    cy.get('[role="tab"]').first().focus();
    cy.focused().should('contain', 'Trending');

    cy.focused().type('{rightarrow}');
    cy.focused().should('contain', 'Starred');

    cy.focused().type('{leftarrow}');
    cy.focused().should('contain', 'Trending');

    cy.focused().type('{rightarrow}');
    cy.focused().type('{enter}');
    cy.get('[role="tab"]')
      .last()
      .within(() => {
        cy.contains('Starred');
      })
      .should('have.attr', 'aria-selected', 'true');
  });

  it('should have proper focus management', () => {
    cy.get('select').should('be.visible').focus();
    cy.focused().should('match', 'select');

    cy.get('[role="radiogroup"] [role="radio"]').first().focus();
    cy.focused().should('have.attr', 'role', 'radio');

    cy.get('article', { timeout: 15000 }).should('exist');
    cy.get('article')
      .first()
      .within(() => {
        cy.get('button').first().focus();
        cy.focused().should('match', 'button');
      });
  });

  it('should have sufficient color contrast', () => {
    cy.get('[role="radiogroup"] [role="radio"]').eq(0).click();
    cy.get('html').should('have.class', 'light');

    cy.get('h1')
      .should('be.visible')
      .and('not.have.css', 'color', 'rgb(255, 255, 255)');

    cy.get('[role="radiogroup"] [role="radio"]').eq(1).click();
    cy.get('html').should('have.class', 'dark');

    cy.get('h1')
      .should('be.visible')
      .and('not.have.css', 'color', 'rgb(0, 0, 0)');
  });

  it('should respect reduced motion preferences', () => {
    cy.visit('/', {
      onBeforeLoad: win => {
        Object.defineProperty(win, 'matchMedia', {
          writable: true,
          value: cy.stub().returns({
            matches: true,
            addEventListener: cy.stub(),
            removeEventListener: cy.stub(),
          }),
        });
      },
    });

    cy.get('body').should('be.visible');
    cy.contains('Discover Amazing Repositories').should('be.visible');
  });

  it('should announce dynamic content changes', () => {
    cy.get('select').select('javascript');
    cy.get('[aria-live]').should('exist');

    cy.get('[role="tab"]').contains('Starred').click();
    cy.get('[role="tabpanel"]').should('have.attr', 'aria-labelledby');
  });

  it('should handle error states accessibly', () => {
    cy.intercept('GET', '**/search/repositories*', {
      statusCode: 500,
      body: { message: 'Server error' },
    }).as('getServerError');

    cy.reload();

    cy.get('[role="alert"]').should('exist');
    cy.get('[role="alert"]').should('have.attr', 'aria-live', 'assertive');
  });
});
