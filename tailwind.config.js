/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cosmic: {
          900: '#0b0c10', // Deepest space
          800: '#1f2833', // Dark navy
          700: '#2a1b3d', // Deep purple
          600: '#44318d', // Royal purple
        },
        gold: {
          400: '#e5d08f',
          500: '#d4af37', // Antique gold
          600: '#b8941f',
        },
        cream: {
          100: '#fcfbf4',
          200: '#f5ecd6', // Warm cream
        }
      },
      fontFamily: {
        heading: ['Cinzel', 'serif'],
        body: ['Inter', 'sans-serif'],
        script: ['Caveat', 'cursive'],
      },
      backgroundImage: {
        'cosmic-gradient': 'linear-gradient(to bottom right, #0b0c10, #1f2833, #2a1b3d)',
        'nebula-overlay': "url('/nebula.png')",
      },
      animation: {
        'slow-spin': 'spin 20s linear infinite',
        'fade-in': 'fadeIn 1s ease-out forwards',
        'pulse-glow': 'pulseGlow 2s infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 10px rgba(212, 175, 55, 0.2)' },
          '50%': { boxShadow: '0 0 20px rgba(212, 175, 55, 0.6)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
