// This is a shim for web and Android where the tab bar is generally opaque.

import { BlurView } from 'expo-blur';
import { StyleSheet } from 'react-native';
import { useUIStore } from '@/store';

export default function TabBarBackground() {
  const { theme } = useUIStore();

  return (
    <BlurView
      tint={theme === 'dark' ? 'dark' : 'light'}
      intensity={95}
      style={StyleSheet.absoluteFillObject}
    />
  );
}

export function useBottomTabOverflow() {
  return 0;
}
