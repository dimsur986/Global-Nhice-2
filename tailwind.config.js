/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef5ff', 100: '#d9e8ff', 200: '#b3d1ff', 300: '#80b3ff',
          400: '#4d8fff', 500: '#1a66ff', 600: '#0047e0', 700: '#0036ad',
          800: '#042a7a', 900: '#0a2050'
        }
      }
    }
  },
  plugins: []
}
