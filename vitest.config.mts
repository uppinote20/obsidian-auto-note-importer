import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    setupFiles: ['tests/setup.ts'],
    include: ['tests/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      include: ['src/**/*.ts'],
      exclude: ['src/types/**', 'src/main.ts', 'src/ui/**']
    }
  },
  resolve: {
    alias: {
      obsidian: fileURLToPath(new URL('./tests/__mocks__/obsidian.mock.ts', import.meta.url))
    }
  }
});
