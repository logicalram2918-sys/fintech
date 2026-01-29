import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // You can add more configurations here, for example:
  // server: {
  //   port: 3000, // Or any port you prefer for your dev server
  // },
  // build: {
  //   outDir: 'build', // Output directory for production build
  // },
});