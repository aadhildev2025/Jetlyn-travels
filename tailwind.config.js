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
          DEFAULT: '#1D23B8',
          dark: '#0F136B',
          light: '#4D53E8',
        },
        accent: {
          DEFAULT: '#FCD200',
          hover: '#E5BE00',
        },
        dark: '#0B0E2A',
      },
      fontFamily: {
        outfit: ['Outfit', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, rgba(15,19,107,0.82) 0%, rgba(11,14,42,0.75) 100%)',
        'testimonials-gradient': 'linear-gradient(rgba(15,19,107,0.95), rgba(11,14,42,0.95))',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        pulseWa: {
          '0%': { boxShadow: '0 0 0 0 rgba(37,211,102,0.4)' },
          '70%': { boxShadow: '0 0 0 15px rgba(37,211,102,0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(37,211,102,0)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        toastIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(-40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
      animation: {
        float: 'float 3s ease-in-out infinite',
        pulseWa: 'pulseWa 2s infinite',
        fadeInUp: 'fadeInUp 0.8s cubic-bezier(0.2,0.8,0.2,1) forwards',
        toastIn: 'toastIn 0.4s forwards',
        slideInRight: 'slideInRight 0.8s cubic-bezier(0.2,0.8,0.2,1) forwards',
        slideInLeft: 'slideInLeft 0.8s cubic-bezier(0.2,0.8,0.2,1) forwards',
      },
      boxShadow: {
        premium: '0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)',
        blue: '0 10px 15px -3px rgba(29,35,184,0.15), 0 4px 6px -2px rgba(29,35,184,0.08)',
      },
    },
  },
  plugins: [],
}
