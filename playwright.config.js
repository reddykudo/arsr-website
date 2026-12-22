import { defineConfig } from "@playwright/test";
const baseURL = "http://127.0.0.1:4173";
export default defineConfig({
  webServer: { command: "npm run build && npm run preview -- --host 127.0.0.1 --strictPort --port 4173", url: baseURL,
  },
  use: { baseURL },
  projects: [
    { name: "mobile", use: { viewport: {width: 360, height: 780} } },
    { name: "desktop", use: { viewport: {width: 1280, height: 800} } }
  ]
});
