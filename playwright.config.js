// @ts-check
import { defineConfig } from "@playwright/test";
require("dotenv").config();

export default defineConfig({
  testDir: "./tests",
  retries: 1,
  workers: 1,
  timeout: 180 * 1000,
  expect: {
    timeout: 30000,
  },
  reporter: [
    ["list"],
    ["html", { open: "never", outputFolder: "execution-reports/playwright-report" }],
    ["json", { outputFile: "execution-reports/results.json" }],
  ],
  use: {
    baseURL: process.env.BASE_URL,
    browserName: "chromium",
    headless: true,
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    ignoreHttpsErrors: true,
    trace: "retain-on-failure",
    viewport: { width: 1440, height: 900 },
  },
  projects: [
    {
      name: "smoke",
      grep: /@smoke/,
    },
    {
      name: "regression",
      grep: /@regression/,
    },
    {
      name: "api",
      testMatch: "**/API Test/**/*.spec.js",
    },
    {
      name: "ui",
      testMatch: "**/UI Test/**/*.spec.js",
    },
  ],
});
