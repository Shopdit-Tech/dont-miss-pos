import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        paper: {
          cream: '#FFF8F0',
          warm: '#FDF5E6',
          line: '#E8D5B7',
          brown: '#8B7355',
          ink: '#2D2D2D',
          accent: '#E74C3C',
          highlight: '#FFEAA7',
          stamp: '#D63031',
        },
        admin: {
          bg: '#F9FAFB',
          sidebar: '#1E293B',
          'sidebar-hover': '#334155',
          'sidebar-active': '#6366F1',
          primary: '#6366F1',
          'primary-hover': '#4F46E5',
          card: '#FFFFFF',
          border: '#E5E7EB',
          text: '#111827',
          muted: '#6B7280',
          success: '#10B981',
          warning: '#F59E0B',
          danger: '#EF4444',
        },
        brand: {
          primary: '#6366F1',
          secondary: '#722ED1',
          success: '#10B981',
          warning: '#F59E0B',
          error: '#EF4444',
          dark: '#141414',
        },
      },
      fontFamily: {
        handwritten: ['Caveat', 'Patrick Hand', 'cursive'],
        main: ['Schoolbell', 'Inter', 'Noto Sans Thai', 'sans-serif'],
        clean: ['Inter', 'Noto Sans Thai', 'sans-serif'],
      },
      animation: {
        'page-flip': 'pageFlip 0.5s ease-in-out',
        'stamp-press': 'stampPress 0.3s ease-out',
        'check-mark': 'checkMark 0.4s ease-in-out',
        'fade-in': 'fadeIn 0.3s ease-in',
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        pageFlip: {
          '0%': { transform: 'rotateY(0deg)', opacity: '1' },
          '50%': { transform: 'rotateY(90deg)', opacity: '0.5' },
          '100%': { transform: 'rotateY(0deg)', opacity: '1' },
        },
        stampPress: {
          '0%': { transform: 'scale(2) rotate(-15deg)', opacity: '0' },
          '70%': { transform: 'scale(0.9) rotate(-5deg)', opacity: '1' },
          '100%': { transform: 'scale(1) rotate(-3deg)', opacity: '1' },
        },
        checkMark: {
          '0%': { transform: 'scale(0)', opacity: '0' },
          '50%': { transform: 'scale(1.2)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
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
  corePlugins: {
    preflight: false,
  },
};

export default config;
