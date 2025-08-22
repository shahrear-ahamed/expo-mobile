import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { View } from 'react-native';
import { useUIStore } from '@/stores';
import { themes } from '../utils/color-theme';

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const { theme } = useUIStore();

  return (
    <>
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
      <View style={themes[theme]} className="flex-1 bg-surface">
        {children}
      </View>
    </>
  );
};
