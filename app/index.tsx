import { useTopicInfiniteList } from "@/hooks/useTopicInfiniteList";
import { TopicCard } from "@/components/TopicCard";
import { ActivityIndicator, FlatList, Text, View } from "react-native";
import { BlurView } from "expo-blur";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Link } from "expo-router";

export default function HomeScreen() {
  const { top, bottom } = useSafeAreaInsets();
  const { data, error, isPending, hasNextPage, fetchNextPage, isFetchingNextPage } = useTopicInfiniteList();

  const flatListData = data?.pages.flatMap((page) => page) || [];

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

    if (flatListData.length === 0)
      return (
        <View className="flex-1 items-center justify-center p-3">
          <Text className="text-center text-base text-black dark:text-white">No topics found</Text>
        </View>
      );

    return (
      <FlatList
        data={flatListData}
        renderItem={({ item }) => (
          <Link href={{ pathname: "/topic/[topicId]", params: { topicId: item.id } }} asChild>
            <TopicCard topic={item} />
          </Link>
        )}
        keyExtractor={(item) => item.id}
        onEndReached={() => {
          if (hasNextPage) fetchNextPage();
        }}
        ListFooterComponent={
          <View style={{ marginBottom: bottom }}>
            {hasNextPage && isFetchingNextPage && (
              <ActivityIndicator size="small" className="text-neutral-900 dark:text-neutral-100" />
            )}
          </View>
        }
        onEndReachedThreshold={0.5}
        contentContainerClassName="gap-3 px-3 pt-14"
        contentContainerStyle={{ marginTop: top }}
      />
    );
  };

  return (
    <View className="flex-1">
      <BlurView className="absolute left-0 right-0 top-0 z-50 px-3 pb-3" style={{ paddingTop: top }}>
        <Text className="text-3xl font-bold text-black dark:text-white">All Topics</Text>
      </BlurView>
      {renderContent()}
    </View>
  );
}
