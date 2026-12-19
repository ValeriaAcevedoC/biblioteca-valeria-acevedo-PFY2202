import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import istanbul from 'vite-plugin-istanbul'

export default defineConfig(({ command, mode, isPreview }) => {
  const medirCobertura = mode === 'coverage'

  return {
    base:
      command === 'build' || isPreview
        ? '/biblioteca-valeria-acevedo-PFY2202/'
        : '/',

    plugins: [
      react(),
      tailwindcss(),

      ...(medirCobertura
        ? [
            istanbul({
              include: 'src/**/*',
              exclude: [
                'node_modules/**',
                'src/tests/**',
              ],
              extension: ['.js', '.jsx'],
              requireEnv: false,
            }),
          ]
        : []),
    ],

    build: {
      sourcemap: medirCobertura,
    },
  }
})