/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard-scss'],
  ignoreFiles: ['**/dist/**', '**/node_modules/**', '**/.zcode/**'],
  rules: {
    'custom-property-pattern': '^xf-[a-z0-9-]+$',
    'selector-class-pattern': '^(xf|is|doc)-[a-z0-9_-]+$',
    'scss/at-rule-no-unknown': true,
    'no-descending-specificity': null,
    'color-function-notation': null,
    'alpha-value-notation': null,
    'declaration-empty-line-before': null,
  },
}
