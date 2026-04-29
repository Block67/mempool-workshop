import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  // Utilise le nom du dépôt pour la production, racine pour le dev local
  base: process.env.NODE_ENV === 'production' ? '/mempool-workshop/' : '/',
})
