import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '',
  plugins: [vue({ features: { optionsAPI: false } }), tailwindcss()],
  server: { host: true, port: 5173, watch: { usePolling: true, interval: 100 } },
})
