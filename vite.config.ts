import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// On GitHub Pages the site lives at https://<user>.github.io/equanimity/,
// so the "pages" build uses /equanimity/ as its starting path.
export default defineConfig(({ mode }) => ({
  base: mode === 'pages' ? '/equanimity/' : '/',
  plugins: [react(), tailwindcss()],
}))
