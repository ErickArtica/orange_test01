import { Given, Then, When } from '@badeball/cypress-cucumber-preprocessor';
import {
  loginWithAccount,
  openAuthenticatedDashboard,
} from '../../support/auth';
import { loginPage } from '../pages/login.page';
import { shellPage } from '../pages/shell.page';
import { heading } from '../pages/controls';

Given('the login page is open', () => loginPage.open());
Given('I am signed in', () => openAuthenticatedDashboard());
When('I sign in with the configured account', () => loginWithAccount());
When('I open {string} from the sidebar', (label) => shellPage.navigate(label));
Then('the authenticated Dashboard is displayed', () =>
  shellPage.assertDashboard(),
);

Then("the Personal Details page displays the account's name fields", () => {
  cy.location('pathname').should(
    'match',
    /\/pim\/viewPersonalDetails\/empNumber\/\d+$/,
  );
  heading('Personal Details').should('be.visible');
  cy.get('input[name="firstName"]')
    .should('be.visible')
    .and('not.have.value', '');
  cy.get('input[name="lastName"]')
    .should('be.visible')
    .and('not.have.value', '');
});
