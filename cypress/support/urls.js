export const routes = {
  login: '/auth/login',
  dashboard: '/dashboard/index',
  employees: '/pim/viewEmployeeList',
  addEmployee: '/pim/addEmployee',
  directory: '/directory/viewDirectory',
  personalDetails: '/pim/viewPersonalDetails/empNumber/',
  employeeApi: '/api/v2/pim/employees',
};

export const appUrl = (path) => `${Cypress.config('baseUrl')}${path}`;
export const appPath = (path) => new URL(appUrl(path)).pathname;
