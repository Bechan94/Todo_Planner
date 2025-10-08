module.exports = {
  env: { browser: true, es2021: true },
  extends: ['plugin:vue/vue3-recommended', 'eslint:recommended'],
  parserOptions: { ecmaVersion: 2022, sourceType: 'module' },
  rules: { 'no-console': 'off', 'vue/multi-word-component-names': 'off' }
}
