import { Then, When } from '@badeball/cypress-cucumber-preprocessor';
import data from '../../fixtures/test-data.json';
import { appPath, routes } from '../../support/urls';
import { heading } from '../pages/controls';
import { shellPage } from '../pages/shell.page';

When('I open {string} from the sidebar', (label) => shellPage.navigate(label));
When('I search the sidebar for {string}', (text) =>
  shellPage.searchInput().type(text),
);
When('I search for an unlisted module', () =>
  shellPage.searchInput().type(data.unlistedModule),
);
When('I clear the sidebar search', () => shellPage.searchInput().clear());

Then(
  'the Dashboard displays {string} and {string}',
  (firstWidget, secondWidget) => {
    shellPage.assertDashboard();
    shellPage.widget(firstWidget).should('be.visible');
    shellPage.widget(secondWidget).should('be.visible');
  },
);

Then('the Directory page is displayed', () => {
  cy.location('pathname').should('eq', appPath(routes.directory));
  heading('Directory').should('be.visible');
});

Then('only the {string} module is listed', (label) => {
  shellPage.visibleModules().should('have.length', 1);
  shellPage.navLink(label).should('be.visible');
});

Then('no sidebar module is listed', () =>
  shellPage.visibleModules().should('not.exist'),
);

Then(
  'the {string} and {string} sidebar links are visible',
  (firstModule, secondModule) => {
    shellPage.searchInput().should('have.value', '');
    shellPage.navLink(firstModule).should('be.visible');
    shellPage.navLink(secondModule).should('be.visible');
  },
);
