import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { apiRoutes } from './api/vitePlugin.js'

// https://vite.dev/config/
export default defineConfig({
  // apiRoutes() liga a nossa API de eventos (pasta /api) ao `npm run dev`.
  plugins: [react(), apiRoutes()],
  server: {
    // Não recarrega a página quando o db.json muda (ele muda a cada CRUD).
    watch: { ignored: ['**/api/db.json'] },
  },
})
