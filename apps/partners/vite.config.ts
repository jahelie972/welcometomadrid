import { defineViteConfig } from '@donotdev/core/vite';
import { appConfig } from './src/config/app';

export default defineViteConfig({
  appConfig,
  server: {
    https: false,
  },
  i18n: {
    additionalPaths: ['../../shared/locales'],
  },
});