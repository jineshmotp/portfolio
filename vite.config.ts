import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { base } from './src/data/site.ts'
import { home, noscript } from './scripts/head.mjs'

export default defineConfig({
  base,
  plugins: [react(), { name: 'head', transformIndexHtml: html => html.replace('<!--head-->', home).replace('<!--noscript-->', noscript) }],
  server: { port: 5205, strictPort: true },
  preview: { port: 5205, strictPort: true }
})
