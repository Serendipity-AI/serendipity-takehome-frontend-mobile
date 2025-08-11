import { apiClient } from "@/api/apiClient";
import { QUERY_LIMIT } from "@/api/constants";
import { Image } from "react-native";

export const fetchTopics = async ({ page }: { page: number }) => {
  try {
    const offset = (page - 1) * QUERY_LIMIT;

    const response = await apiClient.get(`/topic/curated`, {
      params: {
        offset,
        limit: QUERY_LIMIT,
      },
    });

    return response.data;
  } catch (error) {
    throw error;
  }
};

export const fetchMapData = async ({ topicId }: { topicId: string }) => {
  try {
    const response = await apiClient.get(`/map/${topicId}`);
    if (response.data?.images?.original) await Image.prefetch(response.data.images.original);

    return response.data;
  } catch (error) {
    throw error;
  }
};
