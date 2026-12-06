import path from "path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { brotliAssets } from "./vite_brotli.ts";
import { docPages } from "./vite_doc_pages.ts";

const src = (dir: string) => path.resolve(import.meta.dirname, "src", dir);

// Relative base so the build works from any folder or GitHub Pages path
export default defineConfig({
  base: "./",
  server: { port: 5180 },
  plugins: [react(), brotliAssets(), docPages()],
  // Docs pages share one template; vite_doc_pages.ts writes docs/<key>/index.html from it
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(import.meta.dirname, "index.html"),
        docs: path.resolve(import.meta.dirname, "docs.html"),
        // TEMPORARY: pitch drafts at /pitch/ and /pitch/<n>/
        pitch: path.resolve(import.meta.dirname, "pitch/index.html"),
        ...Object.fromEntries(
          [1, 2, 3, 4, 5].map((n) => [`pitch${n}`, path.resolve(import.meta.dirname, `pitch/${n}/index.html`)]),
        ),
      },
    },
  },
  resolve: {
    alias: {
      "@utils": src("lib/utils"),
      "@state": src("lib/state"),
      "@requests": src("lib/requests"),
      "@components": src("lib/components"),
      // DEMO ONLY: fake passkey ceremonies instead of WebAuthn
      ithibati: src("demo/ithibati.ts"),
    },
  },
});
