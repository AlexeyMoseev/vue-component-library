module.exports = {
  root: true,
  env: {
    browser: true,
    es6: true,
  },
  extends: [
    'plugin:vue/essential',
    'airbnb-base',
    '@vue/typescript',
    '@vue/typescript/recommended',
    'plugin:prettier/recommended',
  ],
  globals: {
    Atomics: 'readonly',
    SharedArrayBuffer: 'readonly',
  },
  parserOptions: {
    ecmaVersion: 2023,
    sourceType: 'module',
  },
  plugins: ['vue', 'prettier'],
  rules: {
    // Specific rules
    'vue/multi-word-component-names': 'off',
    'vue/no-v-model-argument': 'off',
    'no-shadow': 'off',

    // Base rules
    camelcase: 'off',
    'import/newline-after-import': 'error',
    'import/no-duplicates': 'error',
    'import/no-useless-path-segments': 'error',
    'import/prefer-default-export': 'off',
    'import/order': [
      'error',
      {
        alphabetize: {
          order: 'asc',
          caseInsensitive: true,
        },
        groups: ['external', 'index', 'sibling', 'parent', 'internal', 'builtin', 'object'],
      },
    ],
    'vue/max-len': [
      'error',
      {
        code: 200,
        template: 9000,
        ignoreTemplateLiterals: true,
        ignoreStrings: true,
        ignoreComments: true,
        ignorePattern: '^import\\W.*',
      },
    ],
    'global-require': 0,
    'quote-props': 0,
    'no-multi-spaces': 'error',
    'no-irregular-whitespace': 'error',
    'prettier/prettier': [
      'error',
      {
        semi: true,
        trailingComma: 'es5',
        singleQuote: true,
        arrowParens: 'avoid',
        printWidth: 100,
      },
    ],
    'spaced-comment': 'error',
    'space-unary-ops': 'error',
    'space-in-parens': 'error',
    'import/extensions': [
      'error',
      'ignorePackages',
      {
        js: 'never',
        jsx: 'never',
        ts: 'never',
        tsx: 'never',
      },
    ],
    'import/no-extraneous-dependencies': ['error', { devDependencies: true }],
  },
  settings: {
    'import/resolver': {
      node: {
        paths: ['.'],
        extensions: ['.js', '.jsx', '.ts', '.d.ts', '.tsx'],
      },
      alias: {
        map: [['~', './']],
        extensions: ['.js', '.jsx', '.ts', '.d.ts', '.tsx'],
      },
    },
  },
  ignorePatterns: ['dist', 'node_modules/'],
};
