import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";

const clientBuild = "build/client";

export default defineConfig({
  appType: "mpa",
  build: { outDir: clientBuild },
  plugins: [{
    name: "static-route-preview",
    configurePreviewServer(server) {
      server.middlewares.use((request, _response, next) => {
        const url = new URL(request.url ?? "/", "http://localhost");
        if ((request.method === "GET" || request.method === "HEAD") &&
          /^\/(?:[a-z0-9-]+\/)*[a-z0-9-]*$/.test(url.pathname)) {
          const index = `${url.pathname.replace(/\/$/, "")}/index.html`;
          const file = existsSync(resolve(clientBuild, `.${index}`)) ? index : "/__spa-fallback.html";
          request.url = file + url.search;
        }
        next();
      });
    },
  }],
});
