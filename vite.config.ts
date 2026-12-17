import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";

// The build inlines all JS and CSS into dist/index.html, so the site is one self-contained file.
// base "./" keeps every URL relative, so the same build works at a domain root (Cloudflare)
// and under a sub-path (GitHub Pages: https://<user>.github.io/<repo>/).
export default defineConfig({
  base: "./",
  plugins: [react(), viteSingleFile()],
});
