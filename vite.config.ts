import { defineConfig } from 'vite'
import tailwind from '@tailwindcss/vite'

export default defineConfig({
  base: '/claritycare-gtm-demo/',
  plugins: [tailwind()],
})
