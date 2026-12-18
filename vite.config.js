import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { javaApi } from './scripts/java.mjs'

export default defineConfig({
  plugins: [react(), { name: 'study-java', configureServer: javaApi, configurePreviewServer: javaApi }],
  optimizeDeps: { include: ['sql.js'] },
  server: { port: 3000, fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/.cache/**'] } },
  preview: { port: 3000 },
})
