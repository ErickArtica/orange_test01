import data from '../fixtures/test-data.json';
import { employeeApi } from './employee-api';

export const newEmployeeId = () =>
  `QA${crypto.randomUUID().slice(0, 8).toUpperCase()}`;

export function reserveEmployee(firstName = data.employee.firstName) {
  const employee = {
    firstName,
    lastName: data.employee.lastName,
    employeeId: newEmployeeId(),
  };

  return employeeApi.byId(employee.employeeId).then(({ status, body }) => {
    expect(status, 'preparation response').to.equal(200);
    expect(body.data, 'synthetic ID is unused').to.deep.equal([]);
    return employee;
  });
}

export function removeEmployeeIfPresent(employee) {
  return employeeApi.byId(employee.employeeId).then(({ body }) => {
    expect(body.data, 'records for the reserved ID').to.have.length.at.most(1);
    if (body.data.length === 0) return;

    const [record] = body.data;
    expect(
      record,
      'only clean up this scenario’s synthetic employee',
    ).to.include(employee);
    employeeApi.delete(record.empNumber).its('status').should('eq', 200);
    return employeeApi
      .byId(employee.employeeId)
      .its('body.data')
      .should('deep.equal', []);
  });
}
