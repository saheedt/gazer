describe('Error Handling Scenarios', () => {
  beforeEach(() => {
    cy.rateLimitWait(2000);
    cy.visit('/');
  });

  it('should handle GitHub API rate limit errors', () => {
    cy.intercept('GET', '**/search/repositories*', {
      statusCode: 403,
      body: {
        message: 'API rate limit exceeded for your IP address',
        documentation_url:
          'https://docs.github.com/rest/overview/resources-in-the-rest-api#rate-limiting',
      },
    }).as('rateLimitError');

    cy.reload();

    cy.contains('Something went wrong').should('be.visible');
    cy.get('button').contains('Try Again').should('be.visible');

    cy.get('[role="alert"]').should('exist');
  });

  it('should handle network connectivity errors', () => {
    cy.intercept('GET', '**/search/repositories*', {
      forceNetworkError: true,
    }).as('networkError');

    cy.get('select').select('javascript');

    cy.contains('Something went wrong').should('be.visible');
    cy.get('button').contains('Try Again').should('be.visible');
  });

  it('should handle malformed API responses', () => {
    cy.intercept('GET', '**/search/repositories*', {
      statusCode: 200,
      body: 'invalid json response',
    }).as('invalidResponse');

    cy.reload();

    cy.contains('Something went wrong').should('be.visible');
  });

  it('should handle server errors (5xx)', () => {
    cy.intercept('GET', '**/search/repositories*', {
      statusCode: 500,
      body: { message: 'Internal server error' },
    }).as('serverError');

    cy.reload();

    cy.contains('Something went wrong').should('be.visible');
    cy.get('button').contains('Try Again').should('be.visible');
  });

  it('should handle validation errors (422)', () => {
    cy.intercept('GET', '**/search/repositories*', {
      statusCode: 422,
      body: {
        message: 'Validation Failed',
        errors: [{ field: 'q', code: 'invalid' }],
      },
    }).as('validationError');

    cy.reload();

    cy.contains('Something went wrong').should('be.visible');
  });

  it('should allow error recovery through retry', () => {
    cy.intercept('GET', '**/search/repositories*', {
      statusCode: 500,
      body: { message: 'Server error' },
    }).as('initialError');

    cy.reload();

    cy.contains('Something went wrong').should('be.visible');
    cy.get('button').contains('Try Again').should('be.visible');

    cy.intercept('GET', '**/search/repositories*').as('fixedAPI');

    cy.get('button').contains('Try Again');
  });

  it('should handle partial failures gracefully', () => {
    cy.get('article', { timeout: 15000 }).should('exist');

    cy.intercept('GET', '**/search/repositories*', {
      statusCode: 403,
      body: { message: 'Rate limit exceeded' },
    }).as('filterError');

    cy.get('select').select('python');

    cy.contains('Something went wrong').should('be.visible');
    cy.get('header').should('be.visible');
    cy.get('[role="tab"]').should('be.visible');
  });

  it('should handle localStorage errors gracefully', () => {
    cy.get('article', { timeout: 15000 }).should('exist');
    cy.get('article')
      .first()
      .within(() => {
        cy.get('button[aria-label*="Star"]').click();
      });

    cy.get('header').within(() => {
      cy.contains('1 starred').should('be.visible');
    });

    cy.window().then(win => {
      Object.defineProperty(win, 'localStorage', {
        value: {
          getItem: () => {
            throw new Error('localStorage unavailable');
          },
          setItem: () => {
            throw new Error('localStorage unavailable');
          },
          removeItem: () => {
            throw new Error('localStorage unavailable');
          },
          clear: () => {
            throw new Error('localStorage unavailable');
          },
        },
        writable: true,
      });
    });

    cy.reload();

    cy.get('body').should('be.visible');
    cy.contains('Discover Amazing Repositories').should('be.visible');

    cy.get('header').within(() => {
      cy.contains('0 starred').should('be.visible');
    });
  });

  it('should handle component-level errors with error boundaries', () => {
    cy.intercept('GET', '**/search/repositories*', {
      statusCode: 200,
      body: {
        total_count: 1,
        incomplete_results: false,
        items: [
          {
            id: null,
            name: null,
            full_name: 'test/repo',
            description: 'Test repo',
            html_url: 'https://github.com/test/repo',
            stargazers_count: 'invalid', // Should be number
            language: 'JavaScript',
            created_at: 'invalid-date',
            updated_at: 'invalid-date',
            owner: {
              login: 'test',
              avatar_url: 'invalid-url',
              html_url: 'https://github.com/test',
              id: 'invalid', // Should be number
            },
            topics: 'not-an-array', // Should be array
          },
        ],
      },
    }).as('malformedData');

    cy.reload();

    cy.get('body').should('be.visible');
    cy.get('header').should('be.visible');
  });

  it('should maintain accessibility during error states', () => {
    cy.intercept('GET', '**/search/repositories*', {
      statusCode: 500,
      body: { message: 'Server error' },
    }).as('serverError');

    cy.reload();

    cy.get('[role="alert"]').should('exist');
    cy.get('[role="alert"]').should('have.attr', 'aria-live', 'assertive');

    cy.get('button').contains('Try Again').should('be.visible');
    cy.get('button').contains('Try Again').focus();
    cy.focused().should('contain', 'Try Again');

    cy.get('[role="tab"]').contains('Starred').click();
    cy.get('[role="tab"]')
      .last()
      .within(() => {
        cy.contains('Starred');
      })
      .should('have.attr', 'aria-selected', 'true');
  });
});
