import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // allow access from other devices on the local network
  // you can also run `npm run dev -- --host 0.0.0.0` or `--host` on the CLI
  server: {
    host: true, // shorthand for 0.0.0.0
  },
})
