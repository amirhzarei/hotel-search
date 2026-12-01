import { defineConfig } from "@playwright/test";

const port = 3090;
const existingServer = process.env.HOTEL_TEST_BASE_URL;
const baseURL = existingServer ?? `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: "./tests",
  use: { baseURL, trace: "retain-on-failure" },
  webServer: existingServer ? undefined : {
    command: `npm run dev -- --webpack --hostname 127.0.0.1 --port ${port}`,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
