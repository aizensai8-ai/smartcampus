import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from "path"

export default defineConfig({
  root: path.resolve(__dirname, "./frontend"),
  plugins: [react(), tailwindcss()],
  
  server: {
    allowedHosts: [".ngrok-free.dev"],
    proxy: {
      "/api": "http://localhost:4000",
    },
  },

  build: {
    outDir: path.resolve(__dirname, "./dist"),
    emptyOutDir: true,
  },

  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./frontend/src"),
    },
  },
})