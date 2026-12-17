import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { federation } from '@module-federation/vite';

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [
    react(),
    federation({
      name: 'header',
      filename: 'remoteEntry.js',

      exposes: {
        './Header': './src/Header.tsx',
      },

      dts: {
        generateTypes: {
          tsConfigPath: './tsconfig.app.json',
        },
      },

      shared: {
        react: { singleton: true },
        'react-dom': { singleton: true },
        'react-router': { singleton: true },
        'react-router-dom': { singleton: true },
      },
    }),
  ],
  resolve: {
    dedupe: ['react', 'react-dom', 'react-router-dom'],
  },
  server: {
    port: 4001,
    strictPort: true,
    origin: 'http://localhost:4001',
  },
})
