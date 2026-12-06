/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0B1626',
          light: '#152742',
          dark: '#060D17',
          muted: '#1E3352',
        },
        ivory: {
          DEFAULT: '#FAF8F4',
          warm: '#F3EFE6',
          border: '#E5DFD3',
        },
        gold: {
          DEFAULT: '#B89352',
          light: '#CEAE74',
          dark: '#96743A',
        },
        ink: {
          DEFAULT: '#121E2E',
          muted: '#526071',
        },
        soft: '#FAF8F4',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'reveal-up': 'revealUp 0.55s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        revealUp: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
