import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // 👈 1. 引入 tailwind v4 插件

export default defineConfig({
    plugins: [
        react(),
        tailwindcss(), // 👈 2. 启用插件
    ],
})