import { appPath, routes } from '../../support/urls';
import { exactText } from './controls';

export const shellPage = {
  navLink(label) {
    return cy.contains('.oxd-main-menu a', exactText(label));
  },

  navigate(label) {
    this.navLink(label).click();
  },

  assertDashboard() {
    cy.location('pathname').should('eq', appPath(routes.dashboard));
    cy.contains('header h6', exactText('Dashboard')).should('be.visible');
    cy.get('.oxd-userdropdown-tab').should('be.visible');
  },
};
