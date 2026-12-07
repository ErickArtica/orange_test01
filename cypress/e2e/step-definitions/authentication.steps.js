import { Given, Then, When } from '@badeball/cypress-cucumber-preprocessor';
import data from '../../fixtures/test-data.json';
import {
  loginWithAccount,
  openAuthenticatedDashboard,
} from '../../support/auth';
import { appUrl, routes } from '../../support/urls';
import { loginPage } from '../pages/login.page';
import { shellPage } from '../pages/shell.page';

Given('the login page is open', () => loginPage.open());
Given('I am signed in', () => openAuthenticatedDashboard());

When('I sign in with the configured account', () => loginWithAccount());
When('I log out using the account menu', () => shellPage.logout());
When('I request the protected Dashboard', () =>
  cy.visit(appUrl(routes.dashboard)),
);

When('I submit the configured username with an invalid password', () => {
  cy.env(['username'], { log: false }).then(({ username }) => {
    loginPage.fill(username, data.invalidPassword);
    loginPage.submit();
  });
});

When('I submit an unknown username with the configured password', () => {
  cy.env(['password'], { log: false }).then(({ password }) => {
    loginPage.fill(data.invalidUsername, password);
    loginPage.submit();
  });
});

When('I submit the login form with {string} filled in', (provided) => {
  cy.env(['username', 'password'], { log: false }).then(
    ({ username, password }) => {
      loginPage.fill(
        provided === 'username' ? username : '',
        provided === 'password' ? password : '',
      );
      loginPage.submit();
    },
  );
});

Then('the authenticated Dashboard is displayed', () =>
  shellPage.assertDashboard(),
);
Then('the login page is displayed', () => loginPage.assertVisible());
Then('the login page shows an invalid credentials error', () => {
  loginPage.assertVisible();
  loginPage
    .errorAlert()
    .should('be.visible')
    .and('contain.text', 'Invalid credentials');
});

Then('the login form requires {string}', (labels) => {
  loginPage.assertVisible();
  const required = labels.split(', ');
  for (const label of ['Username', 'Password']) {
    const validation = loginPage.validation(label);
    if (required.includes(label)) {
      validation.should('be.visible').and('have.text', 'Required');
    } else {
      validation.should('not.exist');
    }
  }
});
