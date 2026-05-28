/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/sidepanel/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        surface: '#F9FAFB',
        border: '#E5E7EB',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      fontSize: {
        base: ['13px', '1.5'],
        xs: ['11px', '1.4'],
        sm: ['12px', '1.4'],
      },
    },
  },
  plugins: [],
};
