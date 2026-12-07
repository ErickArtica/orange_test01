import js from '@eslint/js';
import cypress from 'eslint-plugin-cypress';
import globals from 'globals';

export default [
  { ignores: ['reports/**', 'cypress/{screenshots,videos,downloads}/**'] },
  js.configs.recommended,
  {
    files: ['cypress.config.js', 'config/**/*.js'],
    languageOptions: { sourceType: 'commonjs', globals: globals.node },
  },
  {
    ...cypress.configs.recommended,
    files: ['cypress/**/*.js'],
  },
];
