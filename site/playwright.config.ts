import { defineConfig } from '@playwright/test';

const port = 4391;

// Runs against the built site in `dist/`, so `pnpm run build` comes first.
// `--ignore-lock` keeps `astro preview` in the foreground: under an AI agent
// Astro otherwise starts it in the background and the command returns, and
// Playwright reports that the server exited early.
export default defineConfig({
  testDir: 'e2e',
  forbidOnly: !!process.env.CI,
  reporter: 'list',
  use: {
    baseURL: `http://localhost:${port}`,
    channel: 'chrome',
  },
  webServer: {
    command: `pnpm exec astro preview --port ${port} --ignore-lock`,
    url: `http://localhost:${port}/`,
    reuseExistingServer: false,
    timeout: 60_000,
  },
});
