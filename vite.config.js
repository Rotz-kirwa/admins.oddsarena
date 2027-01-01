import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const local = {
  port: 3001,
  strictPort: true,
  proxy: { "/api": "http://127.0.0.1:8000" },
};

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: { manualChunks: { react: ["react", "react-dom/client", "react-router-dom"] } },
    },
  },
  server: local,
  preview: local,
});
