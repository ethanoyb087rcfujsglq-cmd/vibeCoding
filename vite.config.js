import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // 这里的路径必须与你的 GitHub 仓库名称一致！
  // 例如：如果仓库名是 vibe-coding-demo，则这里为 '/vibe-coding-demo/'
  base: '/vibe-coding-demo/', 
})