import { defineConfig } from "electron-vite";

export default defineConfig({
  main: {
    build: { outDir: "out/main", rollupOptions: { input: "src/main/index.js" } },
  },
  preload: {
    build: { outDir: "out/preload", rollupOptions: { input: "src/preload/index.js" } },
  },
  renderer: {
    root: "src/renderer",
    build: { outDir: "../../out/renderer" },
    server: { port: 5173 },
  },
});
