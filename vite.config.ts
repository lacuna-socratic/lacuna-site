import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";
import { NAME, SITE, TAGLINE, WHAT } from "./src/brand";

/* Fills %NAME%, %WHAT%, %SITE% and %TAGLINE% in the three HTML files from src/brand.ts. */
const brand = {
  name: "brand",
  transformIndexHtml: (html: string) =>
    html.replaceAll("%NAME%", NAME).replaceAll("%WHAT%", WHAT).replaceAll("%SITE%", SITE).replaceAll("%TAGLINE%", TAGLINE),
};

export default defineConfig(({ isSsrBuild }) => ({
  base: "./",
  plugins: [react(), brand],
  resolve: { alias: { "@": resolve(__dirname, "src") } },
  /* The second, page-text build (see src/prerender.tsx) has its own entry and doesn't need public/ again. */
  build: isSsrBuild ? { copyPublicDir: false } : {
    rollupOptions: {
      input: {
        index: resolve(__dirname, "index.html"),
        install: resolve(__dirname, "install.html"),
        technicals: resolve(__dirname, "technicals.html"),
      },
    },
  },
}));
