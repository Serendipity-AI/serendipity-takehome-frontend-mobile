import React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text, View } from 'react-native';

export default function HomeScreen() {
  const {top} = useSafeAreaInsets();
  return (
    <View className="w-full h-full bg-white dark:bg-black" style={{ paddingTop: top }}>
      <Text className="text-2xl font-bold text-center text-black dark:text-white">Hello World</Text>
    </View>
  );
}