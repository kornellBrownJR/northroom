import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Project Pages URL: https://kornellbrownjr.github.io/northroom/
export default defineConfig({
  plugins: [react()],
  base: '/northroom/',
})
