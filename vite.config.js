import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // 加上這行，將 my-react-website 替換成你剛剛在 GitHub 建立的儲存庫名稱
  base: '/myapp/', 
})