import { defineConfig } from "electron-vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  main: { build: { outDir: "out/main" } },
  preload: { build: { outDir: "out/preload" } },
  renderer: {
    root: "src/renderer",
    plugins: [vue()],
    build: { outDir: "../../out/renderer" },
  },
});
