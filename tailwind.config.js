/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          cream: '#F8F6F2',
          blue: '#4DA6FF',
          teal: '#2EC4B6',
          orange: '#F4A261',
          text: '#1F1F1F',
          brown: '#8B5E3C',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
