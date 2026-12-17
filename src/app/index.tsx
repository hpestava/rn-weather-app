import { useEffect, useState } from "react";
import { ActivityIndicator, Button, FlatList, StyleSheet, Text, View } from "react-native";

import { fetchWeather, type Weather } from "@/api/weather";
import { CurrentWeatherView } from "@/components/current-weather";
import { ForecastDayRow } from "@/components/forecast-day-row";
import { DEFAULT_CITY } from "@/constants/default-city";

type ScreenState =
  | { status: "loading" }
  | { status: "error" }
  | { status: "ready"; weather: Weather };

export default function WeatherScreen() {
  const [state, setState] = useState<ScreenState>({ status: "loading" });
  // Changing this number loads the weather again ("Try again" button).
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true; // ignore the answer if the screen was closed before it came
    fetchWeather(DEFAULT_CITY)
      .then((weather) => {
        if (active) setState({ status: "ready", weather });
      })
      .catch(() => {
        if (active) setState({ status: "error" });
      });
    return () => {
      active = false;
    };
  }, [attempt]);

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
      ListHeaderComponent={<CurrentWeatherView cityName={DEFAULT_CITY.name} current={weather.current} />}
      ListFooterComponent={<Text style={styles.attribution}>Weather data by Open-Meteo.com</Text>}
    />
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  errorText: {
    fontSize: 16,
  },
  attribution: {
    fontSize: 12,
    color: "#999",
    textAlign: "center",
    paddingVertical: 16,
  },
});
