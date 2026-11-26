import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), ['VITE_', 'API_URL'])

  return {
    // Allow the project's existing API_URL name in import.meta.env.
    envPrefix: ['VITE_', 'API_URL'],
    plugins: [
      react(),
      tailwindcss(),
    ],

    server: {
      proxy: {
        '/profile': {
          target: env.API_URL,
          changeOrigin: true,
          secure: false,
        }
      }
    }
  }
})
