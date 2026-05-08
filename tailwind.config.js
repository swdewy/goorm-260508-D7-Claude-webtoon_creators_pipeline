/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#F4F1ED',
          light: '#FDFBF9',
          dark: '#EDE8E2',
          deeper: '#E4DDD5',
        },
        rose: {
          dust: '#D4A3A3',
          light: '#EDD5D5',
          dark: '#B88080',
          deeper: '#9A6B6B',
        },
        brown: {
          DEFAULT: '#3E322C',
          light: '#6B5A52',
          muted: '#8C7B73',
          faint: '#B5A89E',
        },
      },
      fontFamily: {
        sans: ['SF Pro Text', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Inter', 'sans-serif'],
        display: ['SF Pro Display', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Inter', 'sans-serif'],
      },
      letterSpacing: {
        tighter: '-0.374px',
        tight: '-0.28px',
        display: '-0.224px',
      },
      boxShadow: {
        product: 'rgba(0, 0, 0, 0.12) 0px 4px 24px 0px',
        card: 'rgba(62, 50, 44, 0.08) 0px 1px 8px 0px',
        rose: 'rgba(212, 163, 163, 0.3) 0px 4px 24px 0px',
      },
      animation: {
        'bounce-slow': 'bounce 2s infinite',
        'float': 'float 3s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
        'spin-slow': 'spin 3s linear infinite',
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-in': 'slideIn 0.4s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          from: { opacity: '0', transform: 'translateX(-16px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
}
