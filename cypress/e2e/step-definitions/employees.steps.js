import { Then, When } from '@badeball/cypress-cucumber-preprocessor';
import { employeesPage } from '../pages/employees.page';
import { tableHeader } from '../pages/controls';
import { newEmployeeId } from '../../support/employee-data';

When('I search for an unassigned employee ID', () =>
  employeesPage.searchById(newEmployeeId()),
);
When('I reset the employee filters', () => employeesPage.reset());
When('I open the Add Employee form', () => employeesPage.openAddForm());
When('I cancel adding the employee', () => employeesPage.cancelAdd());

Then('the employee list is displayed', () => employeesPage.assertList());
Then('the employee list shows no records', () => employeesPage.noRecords());
Then('the employee ID filter is empty', () =>
  employeesPage.idField().should('have.value', ''),
);

Then(
  'the employee list displays the {string} and {string} columns',
  (firstColumn, secondColumn) => {
    employeesPage.assertList();
    tableHeader(firstColumn).should('be.visible');
    tableHeader(secondColumn).should('be.visible');
  },
);

Then('the employee name and ID fields are available', () => {
  employeesPage.assertAddForm();
  employeesPage.nameField('firstName').should('be.visible');
  employeesPage.nameField('lastName').should('be.visible');
  employeesPage.idField().should('be.visible').and('not.have.value', '');
});
