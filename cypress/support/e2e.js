Cypress.Screenshot.defaults({
  blackout: ['.oxd-userdropdown-name', 'input[type="password"]'],
});

beforeEach(() => {
  if (Cypress.expose('target') === 'demo') {
    cy.intercept(
      {
        method: /^(?!(GET|HEAD|OPTIONS)$).+/i,
        pathname: '**/api/**',
        middleware: true,
      },
      (request) => {
        request.reply({ statusCode: 405 });
        throw new Error(
          `Unexpected API write on the public demo: ${request.method}`,
        );
      },
    );
  }
});
