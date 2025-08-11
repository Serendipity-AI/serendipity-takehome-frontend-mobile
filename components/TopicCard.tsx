import { TopicMeta } from "@/types/topicTypes";
import React, { ComponentRef, forwardRef } from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";

type TopicCardProps = {
  topic: TopicMeta;
  onPress?: () => void;
};

export const TopicCard = forwardRef<ComponentRef<typeof TouchableOpacity>, TopicCardProps>(
  ({ topic, onPress }, ref) => {
    const imageUrl = topic.images?.x_small || topic.image_url;

    return (
      <TouchableOpacity
        ref={ref}
        activeOpacity={0.8}
        onPress={onPress}
        className="overflow-hidden rounded-2xl border border-neutral-200/20 bg-white p-2 shadow-2xl dark:border-neutral-700/30 dark:bg-neutral-900"
      >
        <View className="flex-row items-center gap-2">
          {imageUrl && (
            <View className="relative">
              <View className="h-16 w-16 overflow-hidden rounded-xl border-2 border-white/20 shadow-lg dark:border-neutral-700/30">
                <Image source={{ uri: imageUrl }} className="h-full w-full" resizeMode="cover" />
              </View>
              <View className="absolute inset-0 rounded-xl bg-gradient-to-br from-blue-400/20 to-purple-400/20" />
            </View>
          )}

          <View className="flex-1 space-y-1">
            <Text className="text-lg font-bold leading-tight text-neutral-800 dark:text-neutral-100">{topic.name}</Text>
            {topic.provider && (
              <View className="flex-row items-center space-x-2">
                <Text className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
                  {topic.provider.name}
                </Text>
              </View>
            )}
          </View>
        </View>
        {topic.is_new && (
          <View className="absolute right-0 top-0 overflow-hidden rounded-bl-xl bg-blue-500 px-2 py-1.5 shadow-lg dark:bg-blue-500">
            <Text className="text-xs font-bold tracking-wide text-white">NEW</Text>
          </View>
        )}
      </TouchableOpacity>
    );
  },
);

TopicCard.displayName = "TopicCard";
