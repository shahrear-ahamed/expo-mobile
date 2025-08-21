import { Tabs } from 'expo-router';
import React from 'react';
import { Platform } from 'react-native';

import { HapticTab } from '@/components/HapticTab';
import { IconSymbol } from '@/components/ui/IconSymbol';
import TabBarBackground from '@/components/ui/TabBarBackground';
import { useUIStore } from '@/store';

export default function TabLayout() {
  const { theme } = useUIStore();

  // Define theme-based colors
  const colors = {
    light: {
      tint: '#0a7ea4',
      background: '#ffffff',
      tabBarBackground: '#f8f9fa',
      inactive: '#687076',
      border: '#e1e1e1',
    },
    dark: {
      tint: '#4ade80', // green-400
      background: '#111827', // gray-900
      tabBarBackground: '#1f2937', // gray-800
      inactive: '#9ca3af', // gray-400
      border: '#374151', // gray-700
    },
  };

  const currentColors = colors[theme];

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: currentColors.tint,
        tabBarInactiveTintColor: currentColors.inactive,
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarBackground: TabBarBackground,
        tabBarStyle: Platform.select({
          ios: {
            position: 'absolute',
            backgroundColor: currentColors.tabBarBackground,
            borderTopColor: currentColors.border,
          },
          default: {
            backgroundColor: currentColors.tabBarBackground,
            borderTopColor: currentColors.border,
          },
        }),
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="paperplane.fill" color={color} />,
        }}
      />
    </Tabs>
  );
}
