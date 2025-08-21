import { Link } from 'expo-router';
import { Text, TouchableOpacity, View } from 'react-native';
import { useAuthStore, useUIStore } from '@/stores';

export default function TabTwoScreen() {
  const { user, token, logout, setAuth } = useAuthStore();
  const { theme, toggleTheme } = useUIStore();

  return (
    <View className="flex-1 bg-surface">
      {/* Header Section */}
      <View className="p-6 pt-12 bg-primary">
        <Text className="text-2xl font-bold text-white">Settings</Text>
        <Text className="mt-1 text-sm text-white/80">Manage your account and preferences</Text>
      </View>

      <View>
        <Link href="/(tabs)">Link Test</Link>
      </View>

      {/* Content */}
      <View className="flex-1 gap-4 p-6">
        {/* User Card */}
        <View className="p-4 rounded-lg border bg-surface-elevated border-secondary/20">
          <Text className="text-lg font-semibold text-primary">Developer Info</Text>
          <Text className="mt-1 text-on-surface-variant">Developed by Shahrear Ahamed</Text>
          <Text className="mt-2 text-on-surface">User: {user ?? 'Guest'}</Text>
          <Text className="text-on-surface">Theme: {theme}</Text>
        </View>

        {/* Auth Section */}
        <View className="p-4 rounded-lg border bg-surface-elevated border-secondary/20">
          <Text className="mb-3 text-lg font-semibold text-primary">Authentication</Text>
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

        {/* Theme Section */}
        <View className="p-4 rounded-lg border bg-surface-elevated border-secondary/20">
          <Text className="mb-3 text-lg font-semibold text-primary">Appearance</Text>
          <TouchableOpacity onPress={toggleTheme} className="p-3 rounded-lg bg-primary">
            <Text className="font-medium text-center text-white">
              Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
            </Text>
          </TouchableOpacity>
        </View>

        {/* Example Color Showcase */}
        <View className="p-4 rounded-lg border bg-surface-elevated border-secondary/20">
          <Text className="mb-3 text-lg font-semibold text-primary">Color System</Text>
          <View className="gap-2">
            <View className="flex-row gap-2 items-center">
              <View className="w-12 h-12 rounded bg-primary" />
              <View>
                <Text className="font-medium text-on-surface">Primary</Text>
                <Text className="text-xs text-on-surface-variant">Main brand color</Text>
              </View>
            </View>
            <View className="flex-row gap-2 items-center">
              <View className="w-12 h-12 rounded bg-secondary" />
              <View>
                <Text className="font-medium text-on-surface">Secondary</Text>
                <Text className="text-xs text-on-surface-variant">Supporting color</Text>
              </View>
            </View>
            <View className="flex-row gap-2 items-center">
              <View className="w-12 h-12 rounded bg-success" />
              <View>
                <Text className="font-medium text-on-surface">Success</Text>
                <Text className="text-xs text-on-surface-variant">Success states</Text>
              </View>
            </View>
            <View className="flex-row gap-2 items-center">
              <View className="w-12 h-12 rounded bg-warning" />
              <View>
                <Text className="font-medium text-on-surface">Warning</Text>
                <Text className="text-xs text-on-surface-variant">Warning states</Text>
              </View>
            </View>
            <View className="flex-row gap-2 items-center">
              <View className="w-12 h-12 rounded bg-error" />
              <View>
                <Text className="font-medium text-on-surface">Error</Text>
                <Text className="text-xs text-on-surface-variant">Error states</Text>
              </View>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}
