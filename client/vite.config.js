import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5231,
    proxy: {
      '/api': {
        target: 'http://localhost:3131',
        changeOrigin: true
      }
    }
  }
})
