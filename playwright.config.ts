import { defineConfig } from '@playwright/test';

// Só Chromium, a 1440 px (ADR1, RNF3). CHROMIUM_PATH permite usar o Chromium do sistema
// quando o binário do Playwright não roda no ambiente (por exemplo, Alpine/musl).
const executablePath = process.env.CHROMIUM_PATH || undefined;

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  workers: process.env.CI ? 2 : 4,
  reporter: [['list']],
  use: {
    baseURL: 'http://localhost:5173',
    viewport: { width: 1440, height: 900 },
  },
  projects: [
    {
      name: 'chromium',
      use: {
        browserName: 'chromium',
        viewport: { width: 1440, height: 900 },
        launchOptions: executablePath ? { executablePath, args: ['--no-sandbox'] } : {},
      },
    },
  ],
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:5173',
    reuseExistingServer: true,
    timeout: 60_000,
  },
});
