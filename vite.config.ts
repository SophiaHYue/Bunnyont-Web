import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173, // 你可以改成自己想要的開發伺服器端口
    open: true  // 啟動時自動打開瀏覽器
  },
  resolve: {
    alias: {
      "@": "/src" // 讓你可以用 @ 來引用 src 目錄
    }
  },
  build: {
    outDir: "dist", // 打包輸出目錄
    sourcemap: true // 方便除錯
  }
});
