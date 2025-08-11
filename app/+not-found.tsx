import { Stack } from "expo-router";
import { View, Text, TouchableOpacity } from "react-native";
import { router } from "expo-router";

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: "Oops!" }} />
      <View className="flex-1 items-center justify-center p-5">
        <Text className="text-xl font-bold">This screen does not exist.</Text>

        <TouchableOpacity className="mt-4 py-4" onPress={router.back}>
          <Text className="text-[#2e78b7]">Go to home screen!</Text>
        </TouchableOpacity>
      </View>
    </>
  );
}
