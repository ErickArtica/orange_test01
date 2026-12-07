export const routes = {
  login: '/auth/login',
  dashboard: '/dashboard/index',
  employees: '/pim/viewEmployeeList',
  addEmployee: '/pim/addEmployee',
  directory: '/directory/viewDirectory',
};

export const appUrl = (path) => `${Cypress.config('baseUrl')}${path}`;
export const appPath = (path) => new URL(appUrl(path)).pathname;
