/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: '#a435f0',
        brandDark: '#8710d8',
        ink: '#1c1d1f',
        slateSoft: '#f7f9fa'
      }
    }
  },
  plugins: []
};
