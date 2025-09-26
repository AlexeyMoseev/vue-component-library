import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';
import vuetify from 'vite-plugin-vuetify';
import { configDefaults } from 'vitest/config';
import * as path from 'path';

export default defineConfig({
  plugins: [
    vue(),
    vuetify({ autoImport: true }),
    dts({
      include: ['components/*/models.ts'],
      outDir: 'dist/types',
      insertTypesEntry: true,
    }),
  ],
  resolve: {
    alias: {
      '~': path.resolve(__dirname, './'),
    },
  },
  build: {
    lib: {
      entry: path.resolve(__dirname, 'index.ts'),
      name: 'MyComponentLibrary',
      fileName: format => `my-component-library.${format}.js`,
      formats: ['es', 'umd'],
    },
    rollupOptions: {
      external: ['vue', 'vuetify'],
      output: {
        globals: {
          vue: 'Vue',
          vuetify: 'Vuetify',
        },
      },
      onwarn(warning, warn) {
        if (warning.code === 'UNUSED_EXTERNAL_IMPORT' && /resolveDirective/.test(warning.message)) {
          return;
        }
        warn(warning);
      },
    },
  },
  test: {
    ...configDefaults,
    globals: true,
    environment: 'happy-dom',
    setupFiles: [path.resolve(__dirname, './vitest.setup.ts')],
    server: {
      deps: {
        inline: ['vuetify'],
      },
    },
    include: ['**/*.test.ts', '**/*.spec.ts'],
  },
});
