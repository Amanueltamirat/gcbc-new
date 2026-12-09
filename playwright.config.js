import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:5173',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
     {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome'],
        channel: 'chrome', // <--- ADD THIS LINE
      },
    },
    // {
    //   name: 'chromium',
    //   use: { 
    //     ...devices['Desktop Chrome'],
    //     launchOptions: {
    //       // Force software rendering to prevent Windows GPU hang
    //       args: [
    //         '--disable-gpu',
    //         '--disable-software-rasterizer',
    //         '--no-sandbox',
    //         '--disable-dev-shm-usage'
    //       ]
    //     }
    //   },
    // },
    {
      name: 'firefox',
      use: { 
        ...devices['Desktop Firefox'],
        launchOptions: {
          firefoxUserPrefs: {
            // Force Firefox to disable WebRender and hardware acceleration
            'gfx.webrender.all': false,
            'layers.acceleration.disabled': true
          }
        }
      },
    },
  ],
});