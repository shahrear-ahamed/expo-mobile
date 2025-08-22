import { Link, Stack } from 'expo-router';
import { Text, View } from 'react-native';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Oops!', headerShown: false }} />
      <View className="flex-1 justify-center items-center p-5 bg-surface">
        <Text className="text-3xl font-bold leading-8 text-center text-foreground">
          This screen does not exist.
        </Text>
        <Link href="/" asChild>
          <Text className="py-4 mt-4 text-lg leading-7 text-sky-600 underline">
            Go to home screen!
          </Text>
        </Link>
      </View>
    </>
  );
}
