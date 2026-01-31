import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true
    
  },
  base: '/xesv5-landing-page/' ,// 替换成你的仓库名，比如仓库名是abc，就写 /abc/
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'plotly-vendor': ['plotly.js', 'react-plotly.js'],
          'motion-vendor': ['framer-motion']
        }
      }
    }
  }
})