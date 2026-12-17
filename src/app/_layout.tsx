import { Stack } from "expo-router";

import { SettingsProvider } from "@/storage/settings-context";

export default function RootLayout() {
  return (
    <SettingsProvider>
      <Stack>
        <Stack.Screen name="index" options={{ title: "Weather" }} />
        <Stack.Screen name="search" options={{ title: "Search city" }} />
        <Stack.Screen name="settings" options={{ title: "Settings" }} />
      </Stack>
    </SettingsProvider>
  );
}
