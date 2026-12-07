const { defineConfig } = require('cypress');
const {
  addCucumberPreprocessorPlugin,
} = require('@badeball/cypress-cucumber-preprocessor');
const {
  createEsbuildPlugin,
} = require('@badeball/cypress-cucumber-preprocessor/esbuild');
const createBundler = require('@bahmutov/cypress-esbuild-preprocessor');
const { configureTarget, demoUrl } = require('./config/target');

module.exports = defineConfig({
  defaultCommandTimeout: 10000,
  viewportWidth: 1440,
  viewportHeight: 900,
  retries: 0,
  screenshotOnRunFailure: true,
  screenshotsFolder: 'reports/screenshots',
  e2e: {
    baseUrl: demoUrl,
    specPattern: 'cypress/e2e/features/**/*.feature',
    testIsolation: true,
    async setupNodeEvents(on, config) {
      configureTarget(config);
      await addCucumberPreprocessorPlugin(on, config);
      on(
        'file:preprocessor',
        createBundler({ plugins: [createEsbuildPlugin(config)] }),
      );
      return config;
    },
  },
});
