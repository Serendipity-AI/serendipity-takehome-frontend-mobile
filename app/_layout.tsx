import "@/global.css";
import { DarkTheme, DefaultTheme, ThemeProvider } from "@react-navigation/native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useColorScheme } from "react-native";
import "react-native-reanimated";
import * as Icons from "@expo/vector-icons";
import { cssInterop } from "nativewind";

const queryClient = new QueryClient();

Object.keys(Icons).forEach((iconKey) => {
  // @ts-expect-error
  // eslint-disable-next-line import/namespace
  const IconComponent = Icons[iconKey];
  if (IconComponent) {
    cssInterop(IconComponent, {
      className: {
        target: "style",
        nativeStyleToProp: { height: true, width: true, size: true },
      },
    });
  }
});

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
        <Stack>
          <Stack.Screen name="index" options={{ headerShown: false }} />
          <Stack.Screen name="topic/[topicId]" options={{ headerShown: false }} />
          <Stack.Screen name="+not-found" />
        </Stack>
        <StatusBar style="auto" />
      </ThemeProvider>
    </QueryClientProvider>
  );
}
