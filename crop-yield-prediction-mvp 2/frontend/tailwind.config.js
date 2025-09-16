/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#E8F8F5',
          100: '#C7F0E8',
          200: '#8FE1CE',
          300: '#52D1B4',
          400: '#1ABC9C', // Secondary Green
          500: '#16A085', // Primary Green
          600: '#138A70',
          700: '#10725C', // Dark Green variation
          800: '#0E6B5C', // Dark Green
          900: '#0B5A4D',
        },
        accent: {
          50: '#FDF2E9',
          100: '#FCE4CA',
          200: '#F8C794',
          300: '#F39C12', // Light Orange
          400: '#E67E22', // Primary Orange
          500: '#D35400',
          600: '#BA4A00',
          700: '#A04000',
          800: '#873600',
          900: '#6E2C00',
        },
        success: '#27AE60',
        error: '#E74C3C',
        warning: '#F1C40F',
        background: '#F8F9FA',
        foreground: '#2C3E50',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'bounce-slow': 'bounce 2s infinite',
        'pulse-slow': 'pulse 3s infinite',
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
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #16A085 0%, #1ABC9C 100%)',
        'gradient-accent': 'linear-gradient(135deg, #E67E22 0%, #F39C12 100%)',
        'hero-pattern': "url('data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"none\" fill-rule=\"evenodd\"%3E%3Cg fill=\"%2316A085\" fill-opacity=\"0.1\"%3E%3Cpath d=\"m36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')",
      },
      screens: {
        'xs': '475px',
      },
    },
  },
  plugins: [],
}