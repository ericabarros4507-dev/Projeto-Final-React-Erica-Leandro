import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // ami nada nka sabi
    apply: 'serve',
  },
  plugins: [react(), tailwindcss()],
})