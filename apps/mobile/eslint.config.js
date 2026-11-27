const expo = require('eslint-config-expo/flat');

const noLiterals = [
  'error',
  { selector: 'JSXText[value=/\\S/]', message: "Use t('key') from src/i18n." },
  { selector: 'Literal[value=/^#[0-9a-fA-F]{3,8}$/]', message: 'Use tokens.' },
  { selector: 'Literal[value=/^rgba?\\(/]', message: 'Use tokens.' },
];

module.exports = [
  ...expo,
  { ignores: ['dist/*', 'node_modules/*', '.expo/*', 'coverage/*'] },
  {
    files: ['src/**/*.{ts,tsx}', '../../packages/shared/src/**/*.ts'],
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      'no-console': 'error',
      'max-lines': ['error', { max: 300, skipBlankLines: true, skipComments: true }],
      'max-lines-per-function': ['error', { max: 40, skipBlankLines: true, skipComments: true }],
      'no-restricted-syntax': noLiterals,
    },
  },
  { files: ['src/theme/**'], rules: { 'no-restricted-syntax': 'off' } },
];
