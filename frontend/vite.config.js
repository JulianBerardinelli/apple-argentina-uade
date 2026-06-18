import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // Proxy de desarrollo: todas las llamadas a /api se redirigen al backend Spring Boot.
    // Asi el frontend siempre usa rutas relativas (/api/...) y evitamos problemas de CORS en dev.
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    },
  },
})
