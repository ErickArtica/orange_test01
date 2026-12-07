import {
  After,
  Before,
  Given,
  Then,
  When,
} from '@badeball/cypress-cucumber-preprocessor';
import data from '../../fixtures/test-data.json';
import { assertLocalTarget, employeeApi } from '../../support/employee-api';
import {
  removeEmployeeIfPresent,
  reserveEmployee,
} from '../../support/employee-data';
import { appPath, appUrl, routes } from '../../support/urls';
import { validationMessage } from '../pages/controls';
import { employeesPage } from '../pages/employees.page';
import { profilePage } from '../pages/profile.page';
import { shellPage } from '../pages/shell.page';

const { employee: values } = data;

Before({ tags: '@local' }, () => assertLocalTarget());

After({ tags: '@local' }, function () {
  if (this.employee) return removeEmployeeIfPresent(this.employee);
});

function reserve(firstName) {
  return reserveEmployee(firstName).then((employee) => {
    this.employee = employee;
  });
}

Given('I reserve a synthetic employee', reserve);

Given(
  'I reserve a synthetic employee whose first name is at the limit',
  function () {
    return reserve.call(this, 'A'.repeat(values.firstNameLimit));
  },
);

Given('a synthetic employee exists', function () {
  return reserve.call(this).then(() =>
    employeeApi.create(this.employee).then(({ status, body }) => {
      expect(status).to.equal(200);
      expect(body.data).to.include(this.employee);
      expect(body.data.empNumber).to.be.a('number').and.be.greaterThan(0);
      this.empNumber = body.data.empNumber;
    }),
  );
});

Given('its Personal Details page is open', function () {
  cy.visit(appUrl(routes.personalDetails + this.empNumber));
  profilePage.assertEmployee(this.empNumber);
});

When('I save the Add Employee form', () => employeesPage.save());

When('I set a first name one character over the limit', () => {
  employeesPage
    .nameField('firstName')
    .type('A'.repeat(values.firstNameLimit + 1));
  employeesPage.nameField('lastName').click();
});

When('I enter the existing synthetic employee ID', function () {
  employeesPage.fillId(this.employee.employeeId);
  employeesPage.nameField('firstName').click();
});

When('I save the synthetic employee using the Add Employee form', function () {
  const { firstName, lastName, employeeId } = this.employee;
  shellPage.navigate('PIM');
  employeesPage.openAddForm();
  employeesPage.nameField('firstName').type(firstName);
  employeesPage.nameField('lastName').type(lastName);
  employeesPage.fillId(employeeId);
  cy.intercept('POST', appPath(routes.employeeApi)).as('createEmployee');
  employeesPage.save();
  cy.wait('@createEmployee').then(({ response }) => {
    expect(response.statusCode).to.equal(200);
    expect(response.body.data).to.include(this.employee);
    this.empNumber = response.body.data.empNumber;
    profilePage.assertEmployee(this.empNumber);
  });
});

When('I search for the synthetic employee in PIM', function () {
  shellPage.navigate('PIM');
  employeesPage.assertList();
  employeesPage.searchById(this.employee.employeeId);
  employeesPage.row(this.employee.employeeId).should('be.visible');
});

When('I delete the synthetic employee from the list', function () {
  cy.intercept('DELETE', appPath(routes.employeeApi)).as('deleteEmployee');
  employeesPage.deleteRow(this.employee.employeeId);
  cy.wait('@deleteEmployee').then(({ request, response }) => {
    expect(request.body.ids).to.deep.equal([this.empNumber]);
    expect(response.statusCode).to.equal(200);
  });
});

When('I save a new Other Id on the synthetic profile', function () {
  profilePage.field('Other Id').clear();
  profilePage.field('Other Id').type(values.updatedOtherId);
  cy.intercept(
    'PUT',
    appPath(`${routes.employeeApi}/${this.empNumber}/personal-details`),
  ).as('savePersonalDetails');
  profilePage.saveDetails();
  cy.wait('@savePersonalDetails').its('response.statusCode').should('eq', 200);
});

When('I reload the synthetic profile', () => cy.reload());

When('I enter an invalid work email', () => {
  profilePage.field('Work Email').type(values.invalidEmail);
  profilePage.field('Other Email').click();
});

Then('both employee name fields show a required error', () => {
  employeesPage.assertAddForm();
  for (const name of ['firstName', 'lastName']) {
    validationMessage(employeesPage.nameField(name))
      .should('be.visible')
      .and('have.text', 'Required');
  }
});

Then('the first name shows the maximum-length error', () => {
  employeesPage.assertAddForm();
  validationMessage(employeesPage.nameField('firstName'))
    .should('be.visible')
    .and('have.text', `Should not exceed ${values.firstNameLimit} characters`);
});

Then(
  'the new profile contains the complete synthetic first name and employee ID',
  function () {
    profilePage.assertEmployee(this.empNumber);
    profilePage
      .nameField('firstName')
      .should('have.value', this.employee.firstName);
    profilePage
      .field('Employee Id')
      .should('have.value', this.employee.employeeId);
  },
);

Then('the Add Employee form rejects the duplicate ID', () => {
  employeesPage.assertAddForm();
  validationMessage(employeesPage.idField())
    .should('be.visible')
    .and('have.text', 'Employee Id already exists');
});

Then('the list shows the synthetic ID and last name in one row', function () {
  employeesPage
    .row(this.employee.employeeId)
    .should('have.length', 1)
    .within(() =>
      employeesPage.cell(this.employee.lastName).should('be.visible'),
    );
});

Then('the synthetic employee ID is absent from the employee API', function () {
  employeeApi
    .byId(this.employee.employeeId)
    .its('body.data')
    .should('deep.equal', []);
});

Then('the new Other Id is displayed', function () {
  profilePage.assertEmployee(this.empNumber);
  profilePage.field('Other Id').should('have.value', values.updatedOtherId);
});

Then('the work email field shows a format error', () => {
  profilePage.assertSection('Contact Details');
  validationMessage(profilePage.field('Work Email'))
    .should('be.visible')
    .and('have.text', 'Expected format: admin@example.com');
});
