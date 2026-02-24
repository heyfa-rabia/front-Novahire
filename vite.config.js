import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

// Configuration de Vite pour Vue.js
export default defineConfig({
  plugins: [vue()], // Plugin Vue pour compiler les composants
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  },
  server: {
    port: 3000 // Port de développement
  }
})
