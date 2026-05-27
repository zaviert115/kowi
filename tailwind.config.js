/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Fraunces', 'ui-serif', 'Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'ui-serif', 'Georgia', 'serif'],
      },
      colors: {
        cream: {
          DEFAULT: '#FBF7EE',
          100: '#F7F1E1',
          200: '#F3EDDD',
          300: '#EAE0C6',
        },
        forest: {
          700: '#1F3D2E',
          800: '#16301F',
          900: '#0F2618',
          950: '#091810',
        },
        kowhai: {
          400: '#F4C95D',
          500: '#E8B73A',
          600: '#C9931E',
        },
        clay: '#C9824F',
        sage: '#9DAE8E',
      },
      letterSpacing: {
        micro: '0.18em',
      },
      keyframes: {
        pulseRing: {
          '0%': { boxShadow: '0 0 0 0 rgba(244, 201, 93, 0.65)' },
          '70%': { boxShadow: '0 0 0 10px rgba(244, 201, 93, 0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(244, 201, 93, 0)' },
        },
        scrollX: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        pulseRing: 'pulseRing 1.4s ease-out 2',
        marquee: 'scrollX 38s linear infinite',
      },
    },
  },
  plugins: [],
}
