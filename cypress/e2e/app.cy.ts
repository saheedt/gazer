describe('Gazer Application', () => {
  beforeEach(() => {
    cy.rateLimitWait(2000);
    cy.visit('/');
  });

  it('should display the main page with header and navigation', () => {
    cy.get('header').should('be.visible');

    cy.contains('Gazer').should('be.visible');

    cy.contains('Discover Amazing Repositories').should('be.visible');

    cy.contains('Explore trending open source projects').should('be.visible');
  });

  it('should have working tab navigation', () => {
    cy.get('[role="tablist"]').should('be.visible');

    cy.get('[role="tab"]').contains('Trending').should('be.visible');
    cy.get('[role="tab"]')
      .first()
      .within(() => {
        cy.contains('Trending');
      })
      .should('have.attr', 'aria-selected', 'true');

    cy.get('[role="tab"]').contains('Starred').should('be.visible');

    cy.get('[role="tab"]').contains('Starred').click();
    cy.rateLimitWait(1500);
    cy.get('[role="tab"]')
      .last()
      .within(() => {
        cy.contains('Starred');
      })
      .should('have.attr', 'aria-selected', 'true');

    cy.rateLimitWait(1500);
    cy.get('[role="tab"]').contains('Trending').click();
    cy.get('[role="tab"]')
      .first()
      .within(() => {
        cy.contains('Trending');
      })
      .should('have.attr', 'aria-selected', 'true');
  });

  it('should display language filter dropdown', () => {
    cy.get('select').should('be.visible');

    cy.get('select option[value=""]').should('contain', 'All Languages');

    cy.get('select option[value="javascript"]').should('contain', 'JavaScript');
    cy.get('select option[value="typescript"]').should('contain', 'TypeScript');
    cy.get('select option[value="python"]').should('contain', 'Python');
  });

  it('should display theme toggle', () => {
    cy.get('header').within(() => {
      cy.get('[role="radiogroup"]').should('be.visible');
    });
  });

  it('should show loading state initially', () => {
    cy.visit('/');

    cy.get('body').should('be.visible');
  });

  it('should be responsive', () => {
    cy.viewport(375, 667);
    cy.get('header').should('be.visible');
    cy.contains('Gazer').should('be.visible');

    cy.viewport(768, 1024);
    cy.get('header').should('be.visible');
    cy.contains('Discover Amazing Repositories').should('be.visible');

    cy.viewport(1280, 720);
    cy.get('header').should('be.visible');
    cy.get('[role="tablist"]').should('be.visible');
  });

  it('should have accessible navigation', () => {
    cy.get('a').contains('Skip to main content').should('exist');

    cy.get('[role="tablist"]').should('exist');
    cy.get('[role="tab"]').should('have.length.at.least', 2);
    cy.get('main').should('have.attr', 'id', 'main-content');
  });

  it('should handle keyboard navigation', () => {
    cy.get('[role="tab"]').first().focus();
    cy.focused().should('contain', 'Trending');

    cy.focused().type('{rightarrow}');
    cy.focused().should('contain', 'Starred');

    cy.focused().type('{leftarrow}');
    cy.focused().should('contain', 'Trending');
  });
});
