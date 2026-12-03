import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Relative asset paths so the build works under GitHub Pages' /park-cure/ subpath
  base: './',
  // Allow temporary tunnel hosts (localhost.run) to reach the preview server
  preview: { allowedHosts: ['.lhr.life', '.localhost.run'] },
  server: { allowedHosts: ['.lhr.life', '.localhost.run'] },
})
