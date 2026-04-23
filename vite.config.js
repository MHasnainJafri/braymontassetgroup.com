// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,          // allows external access (required for ngrok)
    allowedHosts: true,  // allow ALL hosts (works with changing ngrok URLs)
    port: 3008,
  },
});