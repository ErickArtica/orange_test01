import { appPath, routes } from '../../support/urls';
import { button, exactText, fieldGroup, heading } from './controls';

export const employeesPage = {
  idField() {
    return fieldGroup('Employee Id').find('input');
  },

  nameField(name) {
    return cy.get(`form input[name="${name}"]`);
  },

  assertList() {
    cy.location('pathname').should('eq', appPath(routes.employees));
    heading('Employee Information').should('be.visible');
  },

  openAddForm() {
    cy.contains('header a', exactText('Add Employee')).click();
    this.assertAddForm();
  },

  assertAddForm() {
    cy.location('pathname').should('eq', appPath(routes.addEmployee));
    heading('Add Employee').should('be.visible');
  },

  fillId(employeeId) {
    this.idField().clear();
    this.idField().type(employeeId);
  },

  searchById(employeeId) {
    cy.intercept({
      method: 'GET',
      pathname: appPath(routes.employeeApi),
      query: { employeeId },
    }).as('employeeSearch');
    this.fillId(employeeId);
    button('Search', 'form').click();
    return cy
      .wait('@employeeSearch')
      .its('response.statusCode')
      .should('eq', 200);
  },

  cell(value) {
    return cy.contains('[role="cell"]', exactText(value));
  },

  row(employeeId) {
    return this.cell(employeeId).closest('[role="row"]');
  },

  noRecords() {
    cy.contains(
      '.orangehrm-horizontal-padding span',
      exactText('No Records Found'),
    ).should('be.visible');
    cy.get('.oxd-table-body').find('[role="row"]').should('not.exist');
  },

  reset() {
    button('Reset', 'form').click();
  },

  cancelAdd() {
    button('Cancel', 'form').click();
  },

  save() {
    button('Save', 'form').click();
  },

  deleteRow(employeeId) {
    this.row(employeeId).find('button:has(.bi-trash)').click();
    cy.contains('.orangehrm-dialog-popup button', 'Yes, Delete').click();
  },
};
