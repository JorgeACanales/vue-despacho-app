/** @type {import('tailwindcss').Config} */
export default {
  content: [
    // Escanea todos los archivos de Vue en la carpeta src/
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
