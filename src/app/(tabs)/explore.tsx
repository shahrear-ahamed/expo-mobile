import { Button, Text, View } from 'react-native';
import { useAuthStore, useUIStore } from '@/store';

export default function TabTwoScreen() {
  const { user, token, logout, setAuth } = useAuthStore();
  const { theme, toggleTheme } = useUIStore();

  return (
    <View className="flex-1 gap-5 justify-center items-center w-full h-full bg-white dark:bg-gray-900">
      <View className="mb-10">
        <Text className="text-red-500 dark:text-green-600">Developed by Shahrear Ahamed</Text>
        <Text className="text-xl text-gray-900 dark:text-green-500">User: {user ?? 'Guest'}</Text>
        <Text className="text-xl text-gray-900 dark:text-green-500">Theme: {theme}</Text>
      </View>

      {token ? (
        <Button title="Logout" onPress={logout} />
      ) : (
        <Button title="Login" onPress={() => setAuth('fakeToken123', 'Shahrear')} />
      )}

      <Button title="Toggle Theme" onPress={toggleTheme} />
    </View>
  );
}
