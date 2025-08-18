import { useAuthStore, useUIStore } from "@/store";
import { Button, Text, View } from "react-native";

export default function TabTwoScreen() {
  const { user, token, logout, setAuth } = useAuthStore();
  const { theme, toggleTheme } = useUIStore();

  return (
    <View className="flex-1 justify-center items-center">
      <Text>User: {user ?? "Guest"}</Text>
      <Text>Theme: {theme}</Text>

      {token ? (
        <Button title="Logout" onPress={logout} />
      ) : (
        <Button
          title="Login"
          onPress={() => setAuth("fakeToken123", "Shahrear")}
        />
      )}

      <Button title="Toggle Theme" onPress={toggleTheme} />
    </View>
  );
}
