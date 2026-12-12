import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const githubPagesFallback = {
  name: 'github-pages-fallback',
  closeBundle() {
    copyFileSync(resolve('dist/index.html'), resolve('dist/404.html'))
  },
}

// https://vite.dev/config/
export default defineConfig({
  base: '/react/',
  plugins: [react(), githubPagesFallback],
})
