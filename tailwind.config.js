/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#1e40af',      // Biru islami
        'secondary': '#059669',    // Hijau segar
        'accent': '#f59e0b',       // Emas
        'background': '#f8fafc',   // Background lembut
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}