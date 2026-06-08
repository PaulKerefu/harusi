/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        background: '#F8F5EF',
        primary: '#0F7C66',
        accent: '#C9973F'
      }
    }
  },
  plugins: []
};

