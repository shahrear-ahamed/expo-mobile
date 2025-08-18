import { Button, Text, View } from 'react-native';
import { useAuthStore, useUIStore } from '@/store';

export default function TabTwoScreen() {
  const { user, token, logout, setAuth } = useAuthStore();
  const { theme, toggleTheme } = useUIStore();

  return (
    <View
      className={`flex-1 justify-center items-center w-full h-full gap-5 ${
        theme === 'dark' ? 'bg-gray-900' : 'bg-white'
      }`}
    >
      <View className="mb-10">
        <Text className={`text-xl ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          User: {user ?? 'Guest'}
        </Text>
        <Text className={`text-xl ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          Theme: {theme}
        </Text>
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
