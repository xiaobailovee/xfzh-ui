/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard-scss'],
  ignoreFiles: [
    '**/dist/**',
    '**/node_modules/**',
    '**/.zcode/**',
    // Built by scripts/sync-playground.mjs, i.e. a copy of the compiled library.
    '**/public/playground-vendor/**',
  ],
  overrides: [
    {
      // Without this every .vue file is read as a plain stylesheet, so `<script setup>`
      // is parsed as a selector and the whole run dies on the first one.
      files: ['**/*.vue'],
      customSyntax: 'postcss-html',
    },
    {
      // The docs site is an app, not the published library: demo blocks use short local
      // names (`.slide`, `.tok-kw`) and vue-router owns `.router-link-active`.
      files: ['packages/xfzh-ui-web/**'],
      rules: { 'selector-class-pattern': null },
    },
  ],
  rules: {
    'custom-property-pattern': '^xf-[a-z0-9-]+$',
    'selector-class-pattern': '^(xf|is|doc)-[a-z0-9_-]+$',
    // Vue's SFC-only pseudo-classes.
    'selector-pseudo-class-no-unknown': [true, { ignorePseudoClasses: ['deep', 'global', 'slotted'] }],
    'scss/at-rule-no-unknown': true,
    'no-descending-specificity': null,
    'color-function-notation': null,
    'alpha-value-notation': null,
    'declaration-empty-line-before': null,
  },
}
