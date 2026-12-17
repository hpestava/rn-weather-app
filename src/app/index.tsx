import { router, Stack, useLocalSearchParams, type Href } from "expo-router";
import { SymbolView, type AndroidSymbol } from "expo-symbols";
import { useEffect, useState } from "react";
import { ActivityIndicator, Button, FlatList, Pressable, StyleSheet, Text, View } from "react-native";

import { fetchWeather, type City, type Weather } from "@/api/weather";
import { Attribution } from "@/components/attribution";
import { CurrentWeatherView } from "@/components/current-weather";
import { ForecastDayRow } from "@/components/forecast-day-row";
import { useStartCity } from "@/storage/settings-context";
import { cityFromParams } from "@/utils/city-params";

type ScreenState =
  | { status: "loading" }
  | { status: "error" }
  | { status: "ready"; weather: Weather };

export default function WeatherScreen() {
  // The city chosen on the search screen, or else the city saved on the phone (the default city on the first start).
  const city = cityFromParams(useLocalSearchParams(), useStartCity());

  return (
    <>
      <Stack.Screen options={{ headerRight: () => <HeaderButtons /> }} />
      {/* A new key for a new city: React starts CityWeather again, from "loading". */}
      <CityWeather key={`${city.latitude},${city.longitude}`} city={city} />
    </>
  );
}

function HeaderButtons() {
  return (
    <View style={styles.headerButtons}>
      <HeaderButton icon="search" label="Search city" href="/search" />
      <HeaderButton icon="settings" label="Settings" href="/settings" />
    </View>
  );
}

type HeaderButtonProps = {
  icon: AndroidSymbol;
  label: string;
  href: Href;
};

function HeaderButton({ icon, label, href }: HeaderButtonProps) {
  return (
    <Pressable onPress={() => router.push(href)} hitSlop={12} accessibilityLabel={label}>
      <SymbolView name={{ android: icon, web: icon }} size={24} tintColor="#208AEF" />
    </Pressable>
  );
}

function CityWeather({ city }: { city: City }) {
  const [state, setState] = useState<ScreenState>({ status: "loading" });
  // Changing this number loads the weather again ("Try again" button).
  const [attempt, setAttempt] = useState(0);
  // Plain values, not the `city` object: a new object on every render would load the weather again.
  const { name, latitude, longitude } = city;

  useEffect(() => {
    let active = true; // ignore the answer if the screen was closed before it came
    fetchWeather({ name, latitude, longitude })
      .then((weather) => {
        if (active) setState({ status: "ready", weather });
      })
      .catch(() => {
        if (active) setState({ status: "error" });
      });
    return () => {
      active = false;
    };
  }, [name, latitude, longitude, attempt]);

  function retry() {
    setState({ status: "loading" });
    setAttempt((n) => n + 1);
  }

  if (state.status === "loading") {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (state.status === "error") {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Could not load weather</Text>
        <Button title="Try again" onPress={retry} />
      </View>
    );
  }

  const { weather } = state;
  return (
    <FlatList
      data={weather.daily}
      keyExtractor={(day) => day.date}
      renderItem={({ item }) => <ForecastDayRow day={item} />}
      ListHeaderComponent={<CurrentWeatherView cityName={name} current={weather.current} />}
      ListFooterComponent={<Attribution text="Weather data by Open-Meteo.com" />}
    />
  );
}

const styles = StyleSheet.create({
  headerButtons: {
    flexDirection: "row",
    gap: 24,
  },
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  errorText: {
    fontSize: 16,
  },
});
