/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // برای پروژه‌های React معمولی
    "./app/**/*.{js,ts,jsx,tsx}", // برای Next.js 13+
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./public/**/*.html",
  ],
  theme: {
    extend: {
      colors: {
        // رنگ‌های اصلی پروژه دندانپزشکی
        "dental-darkblue": "#427AA1",
        "dental-secondary": "#EBF2FA",
        "dental-accent": "#679436",
        "dental-dark": "#064789",

        // رنگ‌های خاکستری
        "dental-gray": "#DFE6E9",
        "dental-gray-light": "#F8F9FA",
        "dental-gray-dark": "#6C757D",

        // رنگ‌های اضافی
        "dental-success": "#28A745",
        "dental-warning": "#FFC107",
        "dental-danger": "#DC3545",
        "dental-info": "#17A2B8",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        dental: ["Roboto", "sans-serif"],
      },
      spacing: {
        "dental-sm": "0.5rem",
        "dental-md": "1rem",
        "dental-lg": "1.5rem",
        "dental-xl": "2rem",
      },
      borderRadius: {
        "dental-sm": "0.25rem",
        "dental-md": "0.5rem",
        "dental-lg": "1rem",
        "dental-full": "9999px",
      },
    },
  },
  plugins: [
    require("@tailwindcss/forms"),
    require("@tailwindcss/typography"),
    // افزونه‌های دیگر در صورت نیاز
  ],
};
