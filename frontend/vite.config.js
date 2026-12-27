import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/documents': 'http://127.0.0.1:5000',
      '/dashboard': 'http://127.0.0.1:5000',
      '/api': 'http://127.0.0.1:5000',
    }
  },
})
