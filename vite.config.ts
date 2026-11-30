import react from "@vitejs/plugin-react";
import tailwind from "tailwindcss";
import { defineConfig } from "vite";
import path from "path";
import settings from "./src/content/settings.json";

const escapeHtml = (text: string) =>
  text.replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        char
      ]!,
  );

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: "editable-site-metadata",
      transformIndexHtml(html) {
        return html
          .replace(
            /<title>[\s\S]*?<\/title>/,
            () => `<title>${escapeHtml(settings.siteTitle)}</title>`,
          )
          .replace(
            /(<meta\s+(?:name="description"|property="og:description")\s+content=")[^"]*("\s*\/?>)/g,
            (_, start, end) =>
              `${start}${escapeHtml(settings.metaDescription)}${end}`,
          )
          .replace(
            /(<meta\s+property="og:title"\s+content=")[^"]*("\s*\/?>)/g,
            (_, start, end) =>
              `${start}${escapeHtml(settings.siteTitle)}${end}`,
          );
      },
    },
  ],
  base: "/",
  build: {
    target: "es2018",
  },
  css: {
    postcss: {
      plugins: [tailwind()],
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
