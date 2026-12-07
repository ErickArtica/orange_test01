export const exactText = (label) =>
  new RegExp(`^\\s*${Cypress._.escapeRegExp(label)}\\s*$`);

export const fieldGroup = (label) =>
  cy
    .contains('.oxd-input-group label', exactText(label))
    .closest('.oxd-input-group');

export const heading = (label) => cy.contains('h5, h6', exactText(label));

export const button = (label, scope = '') =>
  cy.contains(`${scope} button`.trim(), exactText(label));

export const validationMessage = (input) =>
  input.closest('.oxd-input-group').find('.oxd-input-field-error-message');

export const tableHeader = (label) =>
  cy.contains('.oxd-table-header-cell', label);
