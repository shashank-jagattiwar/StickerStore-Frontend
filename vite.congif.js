import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/*
 * NO proxy needed here.
 * CorsConfig.java already whitelists http://localhost:5173
 * so the React app talks directly to http://localhost:8080
 */
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
  },
})
