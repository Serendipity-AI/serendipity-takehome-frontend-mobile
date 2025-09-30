import { useTopic } from "@/hooks/useTopic";
import { router, useLocalSearchParams } from "expo-router";
import React from "react";
import { ActivityIndicator, Image, Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AntDesign } from "@expo/vector-icons";
import { DimensionCard } from "@/components/DimensionCard";

export default function TopicScreen() {
  const { topicId } = useLocalSearchParams<{ topicId: string }>();
  const { data: topic, isPending, error } = useTopic(topicId);
  const { top } = useSafeAreaInsets();

  const renderContent = () => {
    if (error)
      return (
        <View className="flex-1 items-center justify-center p-3">
          <Text className="text-center text-base text-red-500">Something went wrong. Please try again later.</Text>
        </View>
      );

    if (isPending)
      return (
        <View className="flex-1 items-center justify-center p-3">
          <ActivityIndicator size="large" className="text-neutral-900 dark:text-neutral-100" />
        </View>
      );

    if (!topic)
      return (
        <View className="flex-1 items-center justify-center p-3">
          <Text className="text-center text-base text-black dark:text-white">This topic does not exist</Text>
        </View>
      );

    return (
      <ScrollView>
        <Image source={{ uri: topic.images?.original }} className="h-64 w-full" />
        <View className="gap-2 p-3">
          <Text className="text-3xl font-bold text-black dark:text-white">{topic.name}</Text>
          {topic.provider && (
            <Text className="text-xl text-neutral-700 dark:text-neutral-300">{topic.provider.name}</Text>
          )}
          <Text className="text-base text-neutral-700 dark:text-neutral-300">{topic.description}</Text>
        </View>

        {topic.dimensions && topic.dimensions.length > 0 && (
          <View className="gap-2 p-3">
            <Text className="text-xl font-bold text-black dark:text-white">Dimensions</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="gap-3 pr-3">
              {topic.dimensions.map((dimension) => (
                <View key={dimension.id} style={{ width: 256 }}>
                  <DimensionCard dimension={dimension} />
                </View>
              ))}
            </ScrollView>
          </View>
        )}
      </ScrollView>
    );
  };

  return (
    <View className="flex-1">
      <Pressable
        className="absolute z-50 mx-3 flex-row items-center justify-between gap-2 rounded-full bg-neutral-300/80 px-3 py-1 dark:bg-neutral-700/80"
        style={{ top }}
        onPress={router.back}
      >
        <AntDesign name="arrow-left" size={20} className="text-black dark:text-white" />
        <Text className="text-xl text-black dark:text-white">Back</Text>
      </Pressable>
      {renderContent()}
    </View>
  );
}
