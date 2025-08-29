describe('Complete User Workflows', () => {
  beforeEach(() => {
    cy.rateLimitWait(5000);
    cy.visit('/');
  });

  it('should complete the full repository discovery workflow', () => {
    cy.contains('Discover Amazing Repositories').should('be.visible');
    cy.get('[role="tab"]')
      .first()
      .within(() => {
        cy.contains('Trending');
      })
      .should('have.attr', 'aria-selected', 'true');

    cy.rateLimitWait();

    cy.get('select').select('javascript');
    cy.get('select').should('have.value', 'javascript');

    cy.get('article', { timeout: 15000 }).should('exist');
    cy.get('article')
      .first()
      .within(() => {
        cy.get('h3').invoke('text').as('repoName');
        cy.get('button[aria-label*="Star"]').click();
      });

    cy.get('header').within(() => {
      cy.contains('1 starred').should('be.visible');
    });

    cy.get('[role="tab"]').contains('Starred').click();
    cy.get('[role="tab"]')
      .last()
      .within(() => {
        cy.contains('Starred');
      })
      .should('have.attr', 'aria-selected', 'true');

    cy.get('article').should('exist');
    cy.get('@repoName').then(repoName => {
      cy.contains(repoName as unknown as string).should('be.visible');
    });

    cy.get('article')
      .first()
      .within(() => {
        cy.get('button[aria-label*="Unstar"]').click();
      });

    cy.contains('No starred repositories yet').should('be.visible');
    cy.get('header').within(() => {
      cy.contains('0 starred').should('be.visible');
    });
    cy.rateLimitWait(5000);
  });

  it('should handle theme switching throughout the workflow', () => {
    cy.get('[role="radiogroup"] [role="radio"]')
      .eq(2)
      .should('have.attr', 'aria-checked', 'true');

    cy.get('[role="radiogroup"] [role="radio"]').eq(1).click();
    cy.get('html').should('have.class', 'dark');

    cy.rateLimitWait(500);
    cy.get('select').select('python');
    cy.get('article', { timeout: 15000 }).should('exist');

    cy.get('article')
      .first()
      .within(() => {
        cy.get('button[aria-label*="Star"]').click();
      });

    cy.get('[role="tab"]').contains('Starred').click();
    cy.get('article').should('exist');

    cy.get('[role="radiogroup"] [role="radio"]').eq(0).click();
    cy.get('html').should('have.class', 'light');

    cy.get('article')
      .first()
      .within(() => {
        cy.get('button[aria-label*="Unstar"]').click();
      });

    cy.rateLimitWait();
    cy.reload();
    cy.get('html').should('have.class', 'light');
    cy.rateLimitWait(5000);
  });

  it('should handle pagination workflow', () => {
    cy.get('article', { timeout: 15000 }).should('exist');
    cy.get('nav[aria-label="Pagination navigation"]').should('exist');

    cy.get('button')
      .contains('Next')
      .then($nextBtn => {
        if ($nextBtn.is(':disabled')) {
          return;
        }

        cy.get('article h3').then($headings => {
          const page1Repos = Array.from($headings).map(h => h.textContent);

          cy.wrap($nextBtn).click();
          cy.rateLimitWait(2000);
          cy.contains('Page 2 of').should('be.visible');

          cy.get('article h3').then($page2Headings => {
            const page2Repos = Array.from($page2Headings).map(
              h => h.textContent
            );

            page1Repos.forEach(repo => {
              expect(page2Repos).to.not.include(repo);
            });
          });
        });
      });
  });

  it('should handle error recovery workflow', () => {
    cy.get('article', { timeout: 15000 }).should('exist');

    cy.intercept('GET', '**/search/repositories*', {
      forceNetworkError: true,
    }).as('networkError');

    cy.get('select').select('rust');

    cy.contains('Something went wrong').should('be.visible');
    cy.get('button').contains('Try Again').should('be.visible');

    cy.intercept('GET', '**/search/repositories*').as('normalAPI');

    cy.get('button').contains('Try Again').click();

    cy.get('article', { timeout: 15000 }).should('exist');
    cy.rateLimitWait(5000);
  });

  it('should handle multiple starred repositories workflow', () => {
    cy.get('article', { timeout: 15000 }).should('exist');

    const repoNames: string[] = [];

    cy.get('article').then($articles => {
      const count = Math.min($articles.length, 3); // Star up to 3 repos

      for (let i = 0; i < count; i++) {
        cy.get('article')
          .eq(i)
          .within(() => {
            cy.get('h3')
              .invoke('text')
              .then(name => {
                repoNames.push(name);
              });
            cy.get('button[aria-label*="Star"]').click();
          });
      }

      cy.get('header').within(() => {
        cy.contains(`${count} starred`).should('be.visible');
      });

      cy.get('[role="tab"]').contains('Starred').click();

      cy.get('article').should('have.length', count);

      if (count > 12) {
        cy.get('nav[aria-label="Pagination navigation"]').should('exist');
      }

      cy.get('article')
        .first()
        .within(() => {
          cy.get('button[aria-label*="Unstar"]').click();
        });

      cy.get('header').within(() => {
        cy.contains(`${count - 1} starred`).should('be.visible');
      });
    });
    cy.rateLimitWait(5000);
  });

  it('should handle responsive design workflow', () => {
    cy.viewport(1280, 720);
    cy.get('article', { timeout: 15000 }).should('exist');
    cy.get('header').should('be.visible');

    cy.viewport(768, 1024);
    cy.get('article').should('exist');
    cy.get('header').should('be.visible');

    cy.viewport(375, 667);
    cy.get('article').should('exist');
    cy.get('header').should('be.visible');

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
  });

  it('should handle external link navigation', () => {
    cy.get('article', { timeout: 15000 }).should('exist');

    cy.get('article')
      .first()
      .within(() => {
        cy.get('a[target="_blank"]').should('exist');
        cy.get('a[target="_blank"]').should(
          'have.attr',
          'rel',
          'noopener noreferrer'
        );

        cy.get('a[target="_blank"]').should('have.attr', 'aria-label');
      });
  });
});
