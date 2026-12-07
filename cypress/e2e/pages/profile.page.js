import { appPath, routes } from '../../support/urls';
import { button, exactText, fieldGroup, heading } from './controls';

const sections = {
  'Personal Details': ['viewPersonalDetails', 'Personal Details'],
  'Contact Details': ['contactDetails', 'Contact Details'],
  'Emergency Contacts': [
    'viewEmergencyContacts',
    'Assigned Emergency Contacts',
  ],
};

export const profilePage = {
  nameField(name) {
    return cy.get(`form input[name="${name}"]`);
  },

  field(label) {
    return fieldGroup(label).find('input');
  },

  tab(label) {
    cy.contains('a[href*="/empNumber/"]', exactText(label)).click();
  },

  assertSection(label) {
    const [route, title] = sections[label];
    cy.location('pathname').should(
      'match',
      new RegExp(`/pim/${route}/empNumber/\\d+$`),
    );
    heading(title).should('be.visible');
  },

  assertEmployee(empNumber) {
    cy.location('pathname').should(
      'eq',
      appPath(routes.personalDetails + empNumber),
    );
    this.assertSection('Personal Details');
  },

  saveDetails() {
    button('Save', '.orangehrm-horizontal-padding form').click();
  },
};
