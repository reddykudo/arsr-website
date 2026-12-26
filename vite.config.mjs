import { defineConfig, build } from "vite";

import { renderPage } from "./render-page.mjs";

// Render the same React tree in development and at build time. No React runtime ships to visitors.
export default defineConfig({
  server: { host: "127.0.0.1", port: 5173, strictPort: true },
  plugins: [
    {
      name: "static-homepage",
      async transformIndexHtml(html, context) {
        let page;
        if (context.server) {
          page = await context.server.ssrLoadModule("/src/main.tsx");
        } else {
          await build({
            configFile: false,
            publicDir: false,
            build: { ssr: "src/main.tsx", outDir: ".render", emptyOutDir: true },
          });
          page = await import(process.cwd() + "/.render/main.js");
        }
        const path = context.originalUrl?.split("?")[0].replace(/^\/|\/$/g, "");
        const policy = page.pages.find(item => item.path === path);
        return renderPage(html, page, policy);
      },
    },
  ],
});
