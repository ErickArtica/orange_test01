const demo = require('../cypress/fixtures/demo.json');

const demoUrl = 'https://opensource-demo.orangehrmlive.com/web/index.php';
const loopbackHosts = ['localhost', '127.0.0.1', '[::1]'];
const suites = {
  all: '',
  smoke: ' and @smoke',
  sanity: ' and @sanity',
  regression: ' and @regression',
  e2e: ' and @e2e',
  api: ' and @api',
};

function configureTarget(config, environment = process.env) {
  const target = environment.ORANGEHRM_TARGET ?? 'demo';
  if (!['demo', 'local'].includes(target)) {
    throw new Error('ORANGEHRM_TARGET must be demo or local.');
  }

  if (
    target === 'demo' &&
    (environment.ORANGEHRM_BASE_URL || config.baseUrl !== demoUrl)
  ) {
    throw new Error('Demo runs use the fixed OrangeHRM public demo URL.');
  }

  let credentials = demo;
  if (target === 'local') {
    const url = new URL(
      environment.ORANGEHRM_BASE_URL ?? 'http://127.0.0.1:18765/web/index.php',
    );
    if (
      !loopbackHosts.includes(url.hostname) ||
      !['http:', 'https:'].includes(url.protocol) ||
      !url.pathname.endsWith('/index.php') ||
      url.username ||
      url.password ||
      url.search ||
      url.hash
    ) {
      throw new Error(
        'ORANGEHRM_BASE_URL must be a loopback URL ending in /index.php.',
      );
    }
    config.baseUrl = url.href;
    credentials = {
      username: environment.ORANGEHRM_USERNAME,
      password: environment.ORANGEHRM_PASSWORD,
    };
    if (!credentials.username || !credentials.password) {
      throw new Error(
        'Set ORANGEHRM_USERNAME and ORANGEHRM_PASSWORD for the local instance.',
      );
    }
  }

  const suite = config.expose?.suite ?? 'all';
  if (!Object.hasOwn(suites, suite)) {
    throw new Error(
      `Unknown suite "${suite}". Use ${Object.keys(suites).join(', ')}.`,
    );
  }

  if (suite === 'api' && target !== 'local') {
    throw new Error('The API suite requires ORANGEHRM_TARGET=local.');
  }

  const scope =
    target === 'demo' ? '@demo and not @local' : '(@demo or @local)';
  if (target === 'demo') {
    config.excludeSpecPattern = ['**/features/local/**/*.feature'];
  }
  config.env = { ...config.env, ...credentials };
  config.expose = {
    ...config.expose,
    target,
    tags: `(${scope})${suites[suite]}`,
  };
  return config;
}

module.exports = { configureTarget, demoUrl };
