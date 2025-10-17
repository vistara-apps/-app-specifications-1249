/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(240, 10%, 4%)',
        accent: 'hsl(142, 76%, 50%)',
        cardBg: 'hsl(240, 10%, 12%)',
        danger: 'hsl(0, 70%, 50%)',
        primary: 'hsl(142, 76%, 36%)',
        success: 'hsl(142, 76%, 40%)',
        surface: 'hsl(240, 10%, 8%)',
        warning: 'hsl(45, 90%, 60%)',
        textPrimary: 'hsl(210, 20%, 98%)',
        textSecondary: 'hsl(210, 10%, 70%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        '2xl': '48px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(142, 76%, 36%, 0.12)',
        'hover': '0 12px 36px hsla(142, 76%, 36%, 0.2)',
      },
      animation: {
        'fade-in': 'fadeIn 0.25s cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 0.4s cubic-bezier(0.22,1,0.36,1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}