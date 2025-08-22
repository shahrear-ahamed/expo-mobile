import { vars } from 'nativewind';

export const themes = {
  light: vars({
    '--color-primary': '#3b82f6', // blue-500
    '--color-secondary': '#64748b', // slate-500
    '--color-success': '#10b981', // emerald-500
    '--color-warning': '#f59e0b', // amber-500
    '--color-error': '#ef4444', // red-500
    '--color-info': '#0ea5e9', // sky-500

    '--color-background': '#ffffff', // white
    '--color-foreground': '#000000', // black
    '--color-surface': '#f9fafb', // gray-50
    '--color-surface-elevated': '#f3f4f6', // gray-100
    '--color-text': '#111827', // gray-900
    '--color-text-variant': '#6b7280', // gray-500
  }),
  dark: vars({
    '--color-primary': '#60a5fa', // blue-400
    '--color-secondary': '#94a3b8', // slate-400
    '--color-success': '#10b981', // emerald-500
    '--color-warning': '#f59e0b', // amber-500
    '--color-error': '#ef4444', // red-500
    '--color-info': '#38bdf8', // sky-400

    '--color-background': '#000000', // black
    '--color-foreground': '#ffffff', // white
    '--color-surface': '#1f2937', // gray-800
    '--color-surface-elevated': '#111827', // gray-900
    '--color-text': '#f9fafb', // gray-50
    '--color-text-variant': '#9ca3af', // gray-400
  }),
};
