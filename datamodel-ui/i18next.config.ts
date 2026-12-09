import { defineConfig } from 'i18next-cli';

export default defineConfig({
  locales: ['fi', 'en', 'sv'],
  extract: {
    input: ['src/**/*.{ts,tsx}', '../common-ui/**/*.{ts,tsx}'],
    ignore: ['../**/node_modules/**'],
    output: 'public/locales/{{language}}/{{namespace}}.json',
    defaultNS: 'common',
    sort: true,
    defaultValue: '',
  },
});
