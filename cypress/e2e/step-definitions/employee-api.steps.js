import { Then, When } from '@badeball/cypress-cucumber-preprocessor';
import { employeeApi } from '../../support/employee-api';

When('I request the employee collection without a session', () => {
  employeeApi.list({ failOnStatusCode: false }).as('employeeResponse');
});

When('I request the employee collection filtered by its ID', function () {
  employeeApi.byId(this.employee.employeeId).as('employeeResponse');
});

When("I request the synthetic employee's personal details", function () {
  employeeApi.personalDetails(this.empNumber).as('employeeResponse');
});

Then('the employee API returns an unauthorized error', () => {
  cy.get('@employeeResponse').then(({ status, body }) => {
    expect(status).to.equal(401);
    expect(body.error).to.deep.include({
      status: 401,
      message: 'Session expired',
    });
  });
});

Then(
  'the response contains only that employee and a total of one',
  function () {
    cy.get('@employeeResponse').then(({ status, body }) => {
      expect(status).to.equal(200);
      expect(body.meta.total).to.equal(1);
      expect(body.data).to.have.length(1);
      expect(body.data[0]).to.include({
        ...this.employee,
        empNumber: this.empNumber,
      });
    });
  },
);

Then('the personal details response identifies the same employee', function () {
  cy.get('@employeeResponse').then(({ status, body }) => {
    expect(status).to.equal(200);
    expect(body.data).to.include({
      ...this.employee,
      empNumber: this.empNumber,
    });
    expect(body.data).to.have.property('otherId');
  });
});
