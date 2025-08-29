describe('Repository Discovery Features', () => {
  beforeEach(() => {
    cy.rateLimitWait(2000);
    cy.visit('/');
  });

  it('should load trending repositories successfully', () => {
    cy.get('body').should('be.visible');

    cy.contains('Discover Amazing Repositories').should('be.visible');

    cy.get('[role="tab"]')
      .first()
      .within(() => {
        cy.contains('Trending');
      })
      .should('have.attr', 'aria-selected', 'true');

    cy.get('select').should('be.visible');
    cy.get('select option[value=""]').should('contain', 'All Languages');
  });

  it('should filter repositories by programming language', () => {
    cy.get('select').should('be.visible');

    cy.get('select').select('javascript');
    cy.get('select').should('have.value', 'javascript');

    cy.wait(2000);

    cy.get('select').select('python');
    cy.get('select').should('have.value', 'python');

    cy.wait(2000);

    cy.get('select').select('');
    cy.get('select').should('have.value', '');
  });

  it('should navigate between trending and starred tabs', () => {
    cy.get('[role="tab"]')
      .first()
      .within(() => {
        cy.contains('Trending');
      })
      .should('have.attr', 'aria-selected', 'true');

    cy.get('[role="tab"]').contains('Starred').click();
    cy.rateLimitWait(500);
    cy.get('[role="tab"]')
      .last()
      .within(() => {
        cy.contains('Starred');
      })
      .should('have.attr', 'aria-selected', 'true');

    cy.contains('No starred repositories yet').should('be.visible');
    cy.contains('Star some repositories from the trending tab').should(
      'be.visible'
    );

    cy.get('[role="tab"]').contains('Trending').click();
    cy.get('[role="tab"]')
      .first()
      .within(() => {
        cy.contains('Trending');
      })
      .should('have.attr', 'aria-selected', 'true');
  });

  it('should display repository cards when data loads', () => {
    cy.get('body').should('be.visible');

    cy.get('article', { timeout: 15000 }).should('exist');

    cy.get('article')
      .first()
      .within(() => {
        cy.get('h3').should('exist');

        cy.get('button[aria-label*="Star"]').should('exist');
      });
  });

  it('should handle starring and unstarring repositories', () => {
    cy.get('article', { timeout: 15000 }).should('exist');

    cy.get('header').within(() => {
      cy.contains('starred').should('be.visible');
    });

    cy.get('article')
      .first()
      .within(() => {
        cy.get('button[aria-label*="Star"]').click();
      });

    cy.get('header').within(() => {
      cy.contains('1 starred').should('be.visible');
    });

    cy.get('[role="tab"]').contains('Starred').click();
    cy.get('article').should('exist');

    cy.get('article')
      .first()
      .within(() => {
        cy.get('button[aria-label*="Unstar"]').click();
      });

    cy.contains('No starred repositories yet').should('be.visible');

    cy.get('header').within(() => {
      cy.contains('0 starred').should('be.visible');
    });
  });

  it('should handle pagination correctly', () => {
    cy.get('article', { timeout: 15000 }).should('exist');

    cy.get('nav[aria-label="Pagination navigation"]').should('exist');

    cy.contains('Page 1 of').should('be.visible');

    cy.get('button')
      .contains('Next')
      .then($btn => {
        if (!$btn.is(':disabled')) {
          cy.wait(2000);
          return cy.wrap($btn).click();
        }
      })
      .then(() => {
        cy.contains('Page 2 of').should('be.visible');
        cy.wait(2000);
        cy.get('button').contains('Previous').click();
        cy.contains('Page 1 of').should('be.visible');
      });
  });

  it('should handle theme switching correctly', () => {
    cy.get('[role="radiogroup"]').should('be.visible');

    cy.get('[role="radiogroup"] [role="radio"]').should('have.length', 3);

    cy.get('[role="radiogroup"] [role="radio"]').eq(0).click();
    cy.get('html').should('have.class', 'light');

    cy.get('[role="radiogroup"] [role="radio"]').eq(1).click();
    cy.get('html').should('have.class', 'dark');

    cy.get('[role="radiogroup"] [role="radio"]').eq(2).click();

    cy.get('html').should('satisfy', $html => {
      return $html.hasClass('light') || $html.hasClass('dark');
    });
  });

  it('should persist theme preference across page reloads', () => {
    cy.get('[role="radiogroup"] [role="radio"]').eq(1).click();
    cy.get('html').should('have.class', 'dark');

    cy.wait(2000);

    cy.reload();

    cy.get('html').should('have.class', 'dark');
    cy.get('[role="radiogroup"] [role="radio"]')
      .eq(1)
      .should('have.attr', 'aria-checked', 'true');
  });

  it('should handle API errors gracefully', () => {
    cy.intercept('GET', '**/search/repositories*', {
      statusCode: 403,
      body: { message: 'API rate limit exceeded' },
    }).as('getRateLimitError');

    cy.reload();

    cy.contains('Something went wrong').should('be.visible');
    cy.get('button').contains('Try Again').should('be.visible');
  });

  it('should handle network errors gracefully', () => {
    cy.intercept('GET', '**/search/repositories*', {
      forceNetworkError: true,
    }).as('getNetworkError');

    cy.reload();

    cy.get('body').should('be.visible');

    cy.contains('Something went wrong').should('be.visible');
  });
});
