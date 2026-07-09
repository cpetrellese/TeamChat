import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  // Relative base so the production build works when loaded from file://
  // (Electron desktop) and from the native web view (Capacitor iOS/Android).
  base: "./",
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
  },
});
