import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The React app fetches relative URLs like /api/products.
// In development and preview, Vite proxies /api to the local Express
// server (server.js) running on port 3000, so no CORS or absolute
// URLs are needed in the React code.
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://localhost:3000'
    }
  },
  preview: {
    proxy: {
      '/api': 'http://localhost:3000'
    }
  }
});
