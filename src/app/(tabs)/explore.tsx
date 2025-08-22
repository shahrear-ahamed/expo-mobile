import { Link } from 'expo-router';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import ThemeToggle from '@/components/ui/ThemeToggle';
import { useAuthStore, useUIStore } from '@/stores';

export default function TabTwoScreen() {
  const { user, token, logout, setAuth } = useAuthStore();
  const { theme, toggleTheme } = useUIStore();

  return (
    <ScrollView className="flex-1 bg-surface">
      {/* Header Section */}
      <View className="p-6 pt-12 bg-primary">
        <Text className="text-2xl font-bold text-white">Settings</Text>
        <Text className="mt-1 text-sm text-white/80">Manage your account and preferences</Text>
      </View>

      {/* Example Link */}
      <View className="p-6">
        <Link href="/(tabs)">
          <Text className="underline text-info">Link Test</Text>
        </Link>
      </View>

      {/* Content */}
      <View className="flex-1 gap-4 p-6">
        {/* User Card */}
        <View className="p-4 rounded-lg border bg-surface-elevated border-secondary/20">
          <Text className="text-lg font-semibold text-foreground">Developer Info</Text>
          <Text className="mt-1 text-foreground">Developed by Shahrear Ahamed</Text>
          <Text className="mt-2 text-foreground">User: {user ?? 'Guest'}</Text>
          <Text className="text-foreground">Theme: {theme}</Text>
        </View>

        {/* Auth Section */}
        <View className="p-4 rounded-lg border bg-surface-elevated border-secondary/20">
          <Text className="mb-3 text-lg font-semibold text-foreground">Authentication</Text>
          {token ? (
            <TouchableOpacity onPress={logout} className="p-3 rounded-lg bg-error">
              <Text className="font-medium text-center text-white">Logout</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              onPress={() => setAuth('fakeToken123', 'Shahrear')}
              className="p-3 rounded-lg bg-success"
            >
              <Text className="font-medium text-center text-white">Login</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Theme Toggle Component */}
        <ThemeToggle />

        {/* Theme Section */}
        <View className="p-4 rounded-lg border bg-surface-elevated border-secondary/20">
          <Text className="mb-3 text-lg font-semibold text-foreground">Appearance</Text>
          <TouchableOpacity onPress={toggleTheme} className="p-3 rounded-lg bg-primary">
            <Text className="font-medium text-center text-white">
              Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
            </Text>
          </TouchableOpacity>
        </View>

        {/* Example Color Showcase */}
        <View className="p-4 rounded-lg border bg-surface-elevated border-secondary/20">
          <Text className="mb-3 text-lg font-semibold text-foreground">Color System</Text>
          <View className="gap-2">
            {/* Primary */}
            <View className="flex-row gap-2 items-center">
              <View className="w-12 h-12 rounded bg-primary" />
              <View>
                <Text className="font-medium text-foreground">Primary</Text>
                <Text className="text-xs text-foreground">Main brand color</Text>
              </View>
            </View>
            {/* Secondary */}
            <View className="flex-row gap-2 items-center">
              <View className="w-12 h-12 rounded bg-secondary" />
              <View>
                <Text className="font-medium text-foreground">Secondary</Text>
                <Text className="text-xs text-foreground">Supporting color</Text>
              </View>
            </View>
            {/* Success */}
            <View className="flex-row gap-2 items-center">
              <View className="w-12 h-12 rounded bg-success" />
              <View>
                <Text className="font-medium text-foreground">Success</Text>
                <Text className="text-xs text-foreground">Success states</Text>
              </View>
            </View>
            {/* Warning */}
            <View className="flex-row gap-2 items-center">
              <View className="w-12 h-12 rounded bg-warning" />
              <View>
                <Text className="font-medium text-foreground">Warning</Text>
                <Text className="text-xs text-foreground">Warning states</Text>
              </View>
            </View>
            {/* Error */}
            <View className="flex-row gap-2 items-center">
              <View className="w-12 h-12 rounded bg-error" />
              <View>
                <Text className="font-medium text-foreground">Error</Text>
                <Text className="text-xs text-foreground">Error states</Text>
              </View>
            </View>
            {/* Info */}
            <View className="flex-row gap-2 items-center">
              <View className="w-12 h-12 rounded bg-info" />
              <View>
                <Text className="font-medium text-foreground">Info</Text>
                <Text className="text-xs text-foreground">Informational states</Text>
              </View>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
