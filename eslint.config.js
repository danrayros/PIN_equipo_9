const { defineConfig } = require('eslint/config');
const globals = require('globals');
const js = require('@eslint/js');

module.exports = defineConfig([
  // 1. Cargamos la configuración recomendada directamente como objeto
  js.configs.recommended,

  // 2. Definimos tus reglas personalizadas y globales
  {
    languageOptions: {
      globals: {
        ...globals.node,
        ...globals.commonjs,
        ...globals.jest,
      },
      ecmaVersion: 2018,
      sourceType: 'commonjs',
    },
    rules: {
      'indent': ['error', 2],
      'quotes': ['error', 'single'],
      'semi': ['error', 'always'],
    },
  }
]);
