import { useColorScheme } from 'nativewind';
import React, { useEffect, useState } from 'react';
import { useUIStore } from '@/stores';

interface ThemeProviderProps {
  children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const { theme } = useUIStore();
  const { setColorScheme } = useColorScheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      setColorScheme(theme);
    }
  }, [theme, setColorScheme, mounted]);

  if (!mounted) return null;

  return <>{children}</>;
};
