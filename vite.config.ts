import fs from "fs";
import path from "path";
import react from "@vitejs/plugin-react";
import { imageSize } from "image-size";
import { defineConfig, type Plugin } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

// Reads the width and height of every photo in art/ at build time, so the shop can reserve each
// painting's space before it loads. Sal only drops a photo in art/; nobody types sizes by hand.
function artSizes(): Plugin {
  const id = "virtual:art-sizes";
  return {
    name: "art-sizes",
    resolveId: (source) => (source === id ? "\0" + id : null),
    load(resolved) {
      if (resolved !== "\0" + id) return null;
      const dir = path.resolve(__dirname, "art");
      const sizes: Record<string, [number, number]> = {};
      for (const f of fs.readdirSync(dir)) {
        const file = path.join(dir, f);
        this.addWatchFile(file);
        try {
          const { width, height } = imageSize(fs.readFileSync(file));
          if (width && height) sizes[f] = [width, height];
        } catch { /* not an image: the paintings check reports it */ }
      }
      return `export default ${JSON.stringify(sizes)};`;
    },
  };
}

// `npm run build`        -> dist/ with separate files (relative paths, works on GitHub Pages)
// `npm run build:single` -> dist/index.html with everything inlined, paintings included
export default defineConfig(({ mode }) => ({
  base: "./",
  plugins: mode === "single" ? [react(), artSizes(), viteSingleFile()] : [react(), artSizes()],
  build: mode === "single" ? { assetsInlineLimit: 100_000_000 } : {},
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
}));
