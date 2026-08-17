import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/stilla/',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        stay: resolve(__dirname, 'stay.html'),
        retreats: resolve(__dirname, 'retreats.html'),
        contact: resolve(__dirname, 'contact.html')
      }
    }
  }
})
