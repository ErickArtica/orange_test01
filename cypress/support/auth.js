import { loginPage } from '../e2e/pages/login.page';
import { shellPage } from '../e2e/pages/shell.page';
import { appUrl, routes } from './urls';

export function loginWithAccount() {
  return cy
    .env(['username', 'password'], { log: false })
    .then(({ username, password }) => {
      loginPage.fill(username, password);
      loginPage.submit();
    });
}

export function openAuthenticatedDashboard() {
  cy.session(
    ['orangehrm-admin', Cypress.config('baseUrl')],
    () => {
      loginPage.open();
      loginWithAccount();
      shellPage.assertDashboard();
    },
    {
      cacheAcrossSpecs: true,
      validate() {
        cy.request({
          url: appUrl(routes.dashboard),
          followRedirect: false,
          failOnStatusCode: false,
          log: false,
        })
          .its('status')
          .should('eq', 200);
      },
    },
  );
  cy.visit(appUrl(routes.dashboard));
  shellPage.assertDashboard();
}
