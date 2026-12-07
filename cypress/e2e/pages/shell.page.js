import { appPath, routes } from '../../support/urls';
import { exactText } from './controls';

export const shellPage = {
  navLink(label) {
    return cy.contains('.oxd-main-menu a', exactText(label));
  },

  navigate(label) {
    this.navLink(label).click();
  },

  searchInput() {
    return cy.get('nav.oxd-navbar-nav input[placeholder="Search"]');
  },

  visibleModules() {
    return cy.get('.oxd-main-menu a');
  },

  widget(label) {
    return cy.contains('.orangehrm-dashboard-widget-name', exactText(label));
  },

  logout() {
    this.widget('Quick Launch').should('be.visible');
    cy.get('.orangehrm-dashboard-widget-loader').should('not.exist');
    cy.get('.oxd-userdropdown-tab').click();
    cy.contains('.oxd-userdropdown a', exactText('Logout')).click();
  },

  assertDashboard() {
    cy.location('pathname').should('eq', appPath(routes.dashboard));
    cy.contains('header h6', exactText('Dashboard')).should('be.visible');
    cy.get('.oxd-userdropdown-tab').should('be.visible');
  },
};
