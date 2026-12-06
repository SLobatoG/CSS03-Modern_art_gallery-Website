import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/CSS03-Modern_art_gallery-Website/',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        location: resolve(__dirname, 'location.html')
      }
    }
  }
})
