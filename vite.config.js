import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'
import markdownLoader from './src/plugins/markdown-loader.js'

import { loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const theme = env.VITE_THEME || 'typescript'
  
  return {
    plugins: [vue(), markdownLoader()],
    resolve: {
      alias: {
        '@template': resolve(__dirname, `templates/${theme}`)
      }
    },
    optimizeDeps: {
      exclude: ['@vue/repl'],
    },
  }
})
