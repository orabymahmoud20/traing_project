import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' بيخلي الموقع يشتغل من أي مسار، على Vercel أو حتى لو فتحت dist محليًا
export default defineConfig({
  plugins: [react()],
  base: './',
})
