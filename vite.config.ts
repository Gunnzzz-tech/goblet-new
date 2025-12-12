import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
    host: true,
    proxy: {
      '/api/jobs': {
        target: 'https://joveo-e30ca98e.s3-accelerate.amazonaws.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/jobs/, '/6072781b/80b07119-aab8-48e0-9606-d04b031cb0cb.xml'),
        secure: false,
      }
    }
  }
})
