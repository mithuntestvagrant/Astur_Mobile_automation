import { defineConfig } from '@astur-mobile/test';

export default defineConfig({
  testDir: './specs',
  timeout: 120_000,
  outputDir: 'test-results/mobile',

  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report/mobile', open: 'never' }]
  ],

  use: {
    screenshot: 'off',
    video: 'off',
    trace: 'on'
  },

  projects: [
    {
      name: 'android-emulator',
      use: {
        astur: {
          platform: 'android',

          timeout: 120_000,

          artifacts: {
            screenshot: 'on',
            video: 'on'
          },

          device: {
            kind: 'emulator',
            avd: 'Pixel_4',      // Your available AVD
            autoBoot: true,      // Astur will start the emulator automatically
            headless: false,
            bootTimeout: 120_000
          },

          app: {
            path: //'./apps/ApiDemos-debug.apk'
            //'./apps/mda-2.2.0-25.apk'
            './apps/astur.demo.android.apk'
          }
        }
      }
    }
  ]
});