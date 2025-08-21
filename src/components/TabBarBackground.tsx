import { BlurView } from 'expo-blur';
import { StyleSheet } from 'react-native';
import { useUIStore } from '@/stores';

export function TabBarBackground() {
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
