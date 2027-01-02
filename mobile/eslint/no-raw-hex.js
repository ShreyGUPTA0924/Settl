// Colours come from src/design. A raw hex colour anywhere else is an error.
const HEX = '#([0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})(?![0-9a-zA-Z])';
const message = 'Use a colour token from src/design instead of a raw hex value.';

module.exports = {
  files: ['**/*.{js,jsx,ts,tsx}'],
  ignores: ['src/design/**'],
  rules: {
    'no-restricted-syntax': [
      'error',
      { selector: `Literal[value=/${HEX}/]`, message },
      { selector: `TemplateElement[value.raw=/${HEX}/]`, message },
    ],
  },
};
