import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import json from '@rollup/plugin-json'; // Import the JSON plugin

export default defineConfig({
  plugins: [react(), json()]
});
