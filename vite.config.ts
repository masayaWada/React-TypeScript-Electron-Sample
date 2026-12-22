/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Electron がファイルから読み込むので、相対パスで出力する
  base: "./",
  // react-scripts と同じ build/ に出力する
  build: { outDir: "build" },
  server: {
    // electron:dev は http://localhost:3000 を待って開くので、ポートを固定する
    port: 3000,
    strictPort: true,
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/setupTests.ts",
  },
});
