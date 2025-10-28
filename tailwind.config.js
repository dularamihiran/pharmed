/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f4ff',
          100: '#e0e9ff',
          200: '#c7d7fe',
          300: '#a4bcfd',
          400: '#8099fa',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
        },
        light: {
          bg: '#f8f9fa',
          card: '#ffffff',
          hover: '#f3f4f6',
          border: '#e5e7eb',
          text: '#1f2937',
          muted: '#6b7280',
          accent: '#f0f4ff',
        },
      },
    },
  },
  plugins: [],
}

