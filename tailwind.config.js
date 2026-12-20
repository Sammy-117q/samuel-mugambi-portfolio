/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0B0C10',
          900: '#101218',
          850: '#14161d',
          800: '#1a1d26',
          700: '#242833',
          600: '#323746',
        },
        bone: {
          50: '#f6f4ef',
          100: '#ece9e1',
          200: '#dcd7ca',
          300: '#c3bcab',
          400: '#a39a85',
          500: '#847963',
        },
        amber: {
          signal: '#e8a33d',
          soft: '#f2c37e',
        },
        green: {
          signal: '#7fb069',
        },
        red: {
          signal: '#d4614f',
        },
      },
      fontFamily: {
        display: ['"Newsreader"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
