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
          900: '#000000', // Pure Black
          800: '#0a0a0a', // Very Dark Gray
          700: '#171717', // Dark Gray
        },
        slate: {
          900: '#0f172a',
          800: '#1e293b',
          400: '#94a3b8',
          300: '#cbd5e1',
        },
        glass: 'rgba(255, 255, 255, 0.05)',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
