import React, { ReactNode } from 'react';
import { ScrollView, ScrollViewProps, View, ViewProps } from 'react-native';
import { SafeAreaView, SafeAreaViewProps } from 'react-native-safe-area-context';

type ScreenViewProps = ViewProps & { children: ReactNode };
type ScrollScreenViewProps = ScrollViewProps & { children: ReactNode };
type SafeScreenProps = SafeAreaViewProps & { children: ReactNode };

// Safe area wrapper
const SafeScreen: React.FC<SafeScreenProps> = ({ children, className }) => {
  return (
    <SafeAreaView className={`flex-1 px-4 bg-surface ${className}`} edges={['top']}>
      {children}
    </SafeAreaView>
  );
};

// Non-scrollable screen
export const ScreenView: React.FC<ScreenViewProps> = ({ children, ...props }) => {
  return (
    <SafeScreen>
      <View className="flex-1 px-4" {...props}>
        {children}
      </View>
    </SafeScreen>
  );
};

// Scrollable screen
export const ScrollScreenView: React.FC<ScrollScreenViewProps> = ({ children, ...props }) => {
  return (
    <SafeScreen>
      <ScrollView className="flex-1" contentContainerClassName="px-4 pb-6" {...props}>
        {children}
      </ScrollView>
    </SafeScreen>
  );
};

export default SafeScreen;
