import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'

// Vite 配置：base 必须与 GitHub Pages 仓库子路径及应用的 Router basename 保持一致。
export default defineConfig({
  base: process.env.VITE_BASE_PATH ?? '/atoms-clone-demo/',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
