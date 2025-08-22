import React from 'react';
import { Text, View } from 'react-native';
import ThemeToggle from '@/components/ui/ThemeToggle';

export default function HomePage() {
  return (
    <View className="flex-1 bg-surface safe-area">
      <View className="flex-1 pt-5">
        <Text className="text-primary">Hello!</Text>
        <ThemeToggle />
      </View>
    </View>
  );
}
