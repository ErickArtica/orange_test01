import { appUrl, routes } from './urls';

export function assertLocalTarget() {
  const url = new URL(Cypress.config('baseUrl'));
  if (
    Cypress.expose('target') !== 'local' ||
    !['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)
  ) {
    throw new Error(
      'Employee API tests require the configured local instance.',
    );
  }
}

function employeeRequest(method, suffix = '', options = {}) {
  assertLocalTarget();
  return cy.request({
    ...options,
    method,
    url: appUrl(routes.employeeApi + suffix),
    followRedirect: false,
  });
}

export const employeeApi = {
  list(options) {
    return employeeRequest('GET', '', options);
  },

  byId(employeeId) {
    return this.list({ qs: { employeeId } });
  },

  personalDetails(empNumber) {
    return employeeRequest('GET', `/${empNumber}/personal-details`);
  },

  create(employee) {
    return employeeRequest('POST', '', { body: employee });
  },

  delete(empNumber) {
    return employeeRequest('DELETE', '', { body: { ids: [empNumber] } });
  },
};
