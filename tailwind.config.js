/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: '#373f51',
          100: '#0b0d10',
          200: '#161921',
          300: '#212631',
          400: '#2d3342',
          500: '#373f51',
          600: '#56627e',
          700: '#7a87a5',
          800: '#a6afc3',
          900: '#d3d7e1'
        },
        celestial: {
          DEFAULT: '#008dd5',
          100: '#001d2b',
          200: '#003956',
          300: '#005681',
          400: '#0072ab',
          500: '#008dd5',
          600: '#12b0ff',
          700: '#4ec4ff',
          800: '#89d8ff',
          900: '#c4ebff'
        },
        dogwood: {
          DEFAULT: '#dfbbb1',
          100: '#381e17',
          200: '#713d2e',
          300: '#a95b45',
          400: '#c78877',
          500: '#dfbbb1',
          600: '#e5c7bf',
          700: '#ebd5cf',
          800: '#f2e3df',
          900: '#f8f1ef'
        },
        coral: {
          DEFAULT: '#f56476',
          100: '#41040b',
          200: '#820817',
          300: '#c40c22',
          400: '#f1243c',
          500: '#f56476',
          600: '#f78492',
          700: '#f9a3ad',
          800: '#fbc2c8',
          900: '#fde0e4'
        },
        cerise: {
          DEFAULT: '#e43f6f',
          100: '#330714',
          200: '#660f27',
          300: '#99163b',
          400: '#cb1d4e',
          500: '#e43f6f',
          600: '#e9658b',
          700: '#ef8ca8',
          800: '#f4b2c5',
          900: '#fad9e2'
        },
        // Alias para compatibilidad
        primary: {
          50: '#c4ebff',
          100: '#89d8ff',
          200: '#4ec4ff',
          300: '#12b0ff',
          400: '#0072ab',
          500: '#008dd5',
          600: '#005681',
          700: '#003956',
          800: '#001d2b',
          900: '#001d2b',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
