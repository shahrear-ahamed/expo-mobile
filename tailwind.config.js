/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/app/**/*.{js,jsx,ts,tsx}', './src/components/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        // Primary colors that change based on theme
        primary: {
          DEFAULT: '#3b82f6', // blue-500 for light mode
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
          950: '#172554',
        },
        // Secondary colors
        secondary: {
          DEFAULT: '#64748b', // slate-500 for light mode
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
          950: '#020617',
        },
        // Success colors
        success: {
          DEFAULT: '#10b981', // emerald-500
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
          800: '#065f46',
          900: '#064e3b',
          950: '#022c22',
        },
        // Warning colors
        warning: {
          DEFAULT: '#f59e0b', // amber-500
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
          950: '#451a03',
        },
        // Error colors
        error: {
          DEFAULT: '#ef4444', // red-500
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
          800: '#991b1b',
          900: '#7f1d1d',
          950: '#450a0a',
        },
        // Dark mode variants
        'primary-dark': {
          DEFAULT: '#60a5fa', // blue-400 for dark mode
          50: '#172554',
          100: '#1e3a8a',
          200: '#1e40af',
          300: '#1d4ed8',
          400: '#2563eb',
          500: '#3b82f6',
          600: '#60a5fa',
          700: '#93c5fd',
          800: '#bfdbfe',
          900: '#dbeafe',
          950: '#eff6ff',
        },
        'secondary-dark': {
          DEFAULT: '#94a3b8', // slate-400 for dark mode
          50: '#020617',
          100: '#0f172a',
          200: '#1e293b',
          300: '#334155',
          400: '#475569',
          500: '#64748b',
          600: '#94a3b8',
          700: '#cbd5e1',
          800: '#e2e8f0',
          900: '#f1f5f9',
          950: '#f8fafc',
        },
      },
    },
  },
  plugins: [
    // Custom plugin to create theme-adaptive colors
    function ({ addUtilities, theme }) {
      const newUtilities = {
        // Text colors
        '.text-primary': {
          color: theme('colors.primary.DEFAULT'),
        },
        '.dark .text-primary': {
          color: theme('colors.primary-dark.DEFAULT'),
        },
        '.text-secondary': {
          color: theme('colors.secondary.DEFAULT'),
        },
        '.dark .text-secondary': {
          color: theme('colors.secondary-dark.DEFAULT'),
        },

        // Background colors
        '.bg-primary': {
          backgroundColor: theme('colors.primary.DEFAULT'),
        },
        '.dark .bg-primary': {
          backgroundColor: theme('colors.primary-dark.DEFAULT'),
        },
        '.bg-secondary': {
          backgroundColor: theme('colors.secondary.DEFAULT'),
        },
        '.dark .bg-secondary': {
          backgroundColor: theme('colors.secondary-dark.DEFAULT'),
        },

        // Border colors
        '.border-primary': {
          borderColor: theme('colors.primary.DEFAULT'),
        },
        '.dark .border-primary': {
          borderColor: theme('colors.primary-dark.DEFAULT'),
        },
        '.border-secondary': {
          borderColor: theme('colors.secondary.DEFAULT'),
        },
        '.dark .border-secondary': {
          borderColor: theme('colors.secondary-dark.DEFAULT'),
        },

        // Surface colors (for cards, containers)
        '.bg-surface': {
          backgroundColor: '#ffffff',
        },
        '.dark .bg-surface': {
          backgroundColor: '#1f2937',
        },
        '.bg-surface-elevated': {
          backgroundColor: '#f9fafb',
        },
        '.dark .bg-surface-elevated': {
          backgroundColor: '#111827',
        },

        // Text colors for surfaces
        '.text-on-surface': {
          color: '#111827',
        },
        '.dark .text-on-surface': {
          color: '#f9fafb',
        },
        '.text-on-surface-variant': {
          color: '#6b7280',
        },
        '.dark .text-on-surface-variant': {
          color: '#9ca3af',
        },
      };

      addUtilities(newUtilities);
    },
  ],
};
