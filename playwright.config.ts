import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:3100";

export default defineConfig({
  testDir: "./tests/browser",
  forbidOnly: !!process.env.CI,
  use: {
    baseURL,
    reducedMotion: "reduce",
    colorScheme: "light",
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
  webServer: {
    // The static homepage selects the contact form at build time.
    command:
      "pnpm build && node --import ./tests/browser/mock-mail.mjs node_modules/next/dist/bin/next start -H 127.0.0.1 -p 3100",
    url: baseURL,
    timeout: 180_000,
    stdout: "pipe",
    env: {
      RESEND_API_KEY: "test-key",
      CONTACT_FROM_EMAIL: "sender@example.com",
      CONTACT_TO_EMAIL: "owner@example.com",
    },
  },
});
