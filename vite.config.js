import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue' // Importa el plugin de Vue
import path from 'path' // Importamos el módulo 'path' de Node.js

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue({
      // **AÑADIDO**: Desactiva la transformación automática de URLs de assets en el template.
      // Esto evita que Vite/Rollup intenten resolver la URL externa de placehold.co.
      template: {
        transformAssetUrls: false,
      }
    }), 
  ],
  // Configuración para resolver el alias de ruta '@/' a 'src/'
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  },
  // Configuración de construcción para indicarle a Rollup que ignore URLs externas
  build: {
    rollupOptions: {
      // Dejamos esto, aunque la solución de 'template' es más efectiva para URLs en SFCs.
      external: [/^https?:\/\//], 
    }
  },
  // Configuración de base necesaria si se sirve desde un subdirectorio en localhost/XAMPP
  base: './', 
})
