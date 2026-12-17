import { StyleSheet, Text, View } from "react-native";

import type { CurrentWeather } from "@/api/weather";
import { getWeatherInfo } from "@/api/weather-codes";
import { WeatherIcon } from "@/components/weather-icon";
import { useUnits } from "@/storage/settings-context";
import { formatTemperature, formatWindSpeed } from "@/utils/format";

type Props = {
  cityName: string;
  current: CurrentWeather;
};

export function CurrentWeatherView({ cityName, current }: Props) {
  const { label } = getWeatherInfo(current.weatherCode);
  const { units } = useUnits();
  return (
    <View style={styles.container}>
      <Text style={styles.city}>{cityName}</Text>
      <WeatherIcon weatherCode={current.weatherCode} size={96} isDay={current.isDay} />
      <Text style={styles.temperature}>{formatTemperature(current.temperature, units)}</Text>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.wind}>Wind {formatWindSpeed(current.windSpeed, units)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingVertical: 24,
  },
  city: {
    fontSize: 28,
    fontWeight: "600",
    marginBottom: 8,
  },
  temperature: {
    fontSize: 56,
    fontWeight: "300",
  },
  label: {
    fontSize: 18,
  },
  wind: {
    fontSize: 14,
    color: "#666",
    marginTop: 4,
  },
});
