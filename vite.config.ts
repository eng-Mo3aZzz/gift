import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { nitro } from "nitro/vite";

// GitHub Pages serves a project site from /<repo-name>/. The deploy workflow sets
// BASE_PATH to that value; locally it defaults to "/".
const rawBase = process.env["BASE_PATH"] ?? "/";
const base = `/${rawBase.replace(/^\/+|\/+$/g, "")}/`.replace(/^\/\/$/, "/");

export default defineConfig({
  base,
  plugins: [
    tsConfigPaths(),
    tanstackStart({
      // Use src/server.ts as the server entry (SSR error wrapper).
      server: { entry: "server" },
      // Generate the page as static HTML at build time (no server needed at runtime).
      prerender: {
        enabled: true,
        crawlLinks: true,
        failOnError: true,
      },
    }),
    viteReact(),
    tailwindcss(),
    nitro(),
  ],
});
