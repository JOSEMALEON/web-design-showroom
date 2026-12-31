import { defineConfig, devices } from '@playwright/test';
const base = process.env.TEST_URL || 'http://localhost:4321/web-design-showroom/';
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  workers: 4,
  timeout: 45_000,
  reporter: [['list']],
  use: { baseURL: base },
  projects: [
    { name: 'escritorio', use: { ...devices['Desktop Chrome'] } },
    // Emulación de pantalla y tacto sobre Chromium; no sustituye a probar en Safari.
    { name: 'ipad', use: { ...devices['iPad Pro 11'], browserName: 'chromium' } },
    { name: 'movil', use: { ...devices['iPhone 14'], browserName: 'chromium' } },
  ],
  webServer: process.env.TEST_URL ? undefined : { command: 'npm run preview -- --port 4321', url: base, reuseExistingServer: true },
});
