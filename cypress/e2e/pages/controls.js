export const exactText = (label) =>
  new RegExp(`^\\s*${Cypress._.escapeRegExp(label)}\\s*$`);

export const fieldGroup = (label) =>
  cy
    .contains('.oxd-input-group label', exactText(label))
    .closest('.oxd-input-group');

export const heading = (label) => cy.contains('h5, h6', exactText(label));
