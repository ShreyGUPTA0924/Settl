const { defineConfig, globalIgnores } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const noRawHex = require('./eslint/no-raw-hex');

module.exports = defineConfig([
  globalIgnores(['dist/**', '.expo/**', 'android/**', 'ios/**', 'coverage/**']),
  expoConfig,
  noRawHex,
  {
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/ban-ts-comment': 'error',
    },
    files: ['**/*.ts', '**/*.tsx'],
  },
]);
