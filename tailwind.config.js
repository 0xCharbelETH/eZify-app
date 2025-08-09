/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'cosmic': "url('data:image/svg+xml,%3Csvg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 1000 1000\"%3E%3Cdefs%3E%3CradialGradient id=\"a\" cx=\".5\" cy=\".5\" r=\".8\"%3E%3Cstop offset=\"0\" stop-color=\"%23000\"%3E%3C/stop%3E%3Cstop offset=\".5\" stop-color=\"%23001122\"%3E%3C/stop%3E%3Cstop offset=\"1\" stop-color=\"%23000\"%3E%3C/stop%3E%3C/radialGradient%3E%3C/defs%3E%3Crect width=\"100%25\" height=\"100%25\" fill=\"url(%23a)\"%3E%3C/rect%3E%3C/svg%3E')",
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'twinkle': 'twinkle 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        twinkle: {
          '0%': { opacity: '0.3' },
          '100%': { opacity: '1' },
        }
      }
    },
  },
  plugins: [],
}