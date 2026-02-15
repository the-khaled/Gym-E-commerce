/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./html/**/*.html",
    "./js/**/*.js"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          500: '#D43B3B',
          600: '#ea580c',
        },
        dark: '#0f172a',
        card: '#1e2937',
      },
      fontFamily: {
        heading: ['Inter', 'sans-serif'],
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(15px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' }
        },
        cartPop: {
          '0%': { transform: 'scale(0.5) translateY(20px)', opacity: '0' },
          '70%': { transform: 'scale(1.15)' },
          '100%': { transform: 'scale(1) translateY(0)' }
        }
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'scale-in': 'scaleIn 0.5s ease-out forwards',
        'cart-pop': 'cartPop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)'
      }
    }
  },
  plugins: []
}