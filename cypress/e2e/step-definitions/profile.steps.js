import { Given, Then, When } from '@badeball/cypress-cucumber-preprocessor';
import { profilePage } from '../pages/profile.page';
import { tableHeader } from '../pages/controls';

Given('I note the current profile URL', function () {
  profilePage.assertSection('Personal Details');
  cy.location('pathname').then((path) => {
    this.profilePath = path;
  });
});

When('I open the {string} profile tab', (label) => profilePage.tab(label));

Then("the Personal Details page displays the account's name fields", () => {
  profilePage.assertSection('Personal Details');
  profilePage
    .nameField('firstName')
    .should('be.visible')
    .and('not.have.value', '');
  profilePage
    .nameField('lastName')
    .should('be.visible')
    .and('not.have.value', '');
});

Then(
  'Contact Details displays the {string} and {string} fields',
  (firstField, secondField) => {
    profilePage.assertSection('Contact Details');
    profilePage.field(firstField).should('be.visible');
    profilePage.field(secondField).should('be.visible');
  },
);

Then(
  'Emergency Contacts displays the {string} and {string} columns',
  (firstColumn, secondColumn) => {
    profilePage.assertSection('Emergency Contacts');
    tableHeader(firstColumn).should('be.visible');
    tableHeader(secondColumn).should('be.visible');
  },
);

Then('the same Personal Details page is displayed', function () {
  profilePage.assertSection('Personal Details');
  cy.location('pathname').should('eq', this.profilePath);
});
