import { defineConfig } from 'vitest/config';

// The unit suite is `test/` alone. Without this limit vitest also collects
// the Playwright files under `e2e/`, which fail outside Playwright's runner.
export default defineConfig({
  test: {
    include: ['test/**/*.test.ts'],
  },
});
