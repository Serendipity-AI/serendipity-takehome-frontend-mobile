import { apiClient } from "@/api/apiClient";
import { QUERY_LIMIT } from "@/api/constants";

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
