import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  // 构建产物输出到 dist/，这个目录就是丢 Cloudflare Pages / GitHub Pages 的东西
  build: {
    outDir: 'dist',
  },
  // 如果用 Hash 路由（# 开头），部署静态托管不用配 rewrite，最省事
})
