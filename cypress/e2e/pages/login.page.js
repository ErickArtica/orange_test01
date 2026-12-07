import { appPath, appUrl, routes } from '../../support/urls';
import { exactText, fieldGroup } from './controls';

export const loginPage = {
  open() {
    cy.visit(appUrl(routes.login));
    this.assertVisible();
  },

  field(name) {
    return cy.get(`form input[name="${name}"]`);
  },

  fill(username, password) {
    if (username)
      this.field('username').type(username, {
        log: false,
        parseSpecialCharSequences: false,
      });
    if (password)
      this.field('password').type(password, {
        log: false,
        parseSpecialCharSequences: false,
      });
  },

  submit() {
    cy.contains('form button[type="submit"]', exactText('Login')).click();
  },

  assertVisible() {
    cy.location('pathname').should('eq', appPath(routes.login));
    this.field('username').should('be.visible');
    this.field('password')
      .should('be.visible')
      .and('have.attr', 'type', 'password');
  },

  validation(label) {
    return fieldGroup(label).find('.oxd-input-field-error-message');
  },

  errorAlert() {
    return cy.get('[role="alert"].oxd-alert--error');
  },
};
