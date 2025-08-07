import { Dimension } from "@/types/dimensionTypes";
import { View, Text } from "react-native";

type DimensionCardProps = {
  dimension: Dimension;
};

export const DimensionCard = ({ dimension }: DimensionCardProps) => {
  const truncatedDescription = dimension.description?.split("\n").slice(0, 3).join("\n");

  return (
    <View className="relative h-32 overflow-hidden rounded-lg bg-neutral-200 p-3 dark:bg-neutral-800">
      <Text className="text-lg font-bold text-neutral-800 dark:text-neutral-200">{dimension.name}</Text>
      <Text className="line-clamp-1 text-sm text-neutral-600 dark:text-neutral-400" numberOfLines={3}>
        {truncatedDescription}
      </Text>
    </View>
  );
};
