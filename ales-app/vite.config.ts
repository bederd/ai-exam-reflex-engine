import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Frontend, Tauri olmadan da tarayıcıda çalışır (npm run dev).
// Tauri eklendiğinde bu port dev-server olarak kullanılır.
export default defineConfig({
  plugins: [react()],
  clearScreen: false,
  server: {
    port: 1420,
    strictPort: false,
  },
});
