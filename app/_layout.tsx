import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import React from "react";
import "react-native-reanimated";

const queryClient = new QueryClient();

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />

        {/* Màn hình chi tiết sản phẩm, hiển thị dạng modal */}
        <Stack.Screen
          name="product-detail"
          options={{
            presentation: "modal",
            headerShown: false, // Ẩn header mặc định để tự custom
          }}
        />
      </Stack>
    </QueryClientProvider>
  );
}
