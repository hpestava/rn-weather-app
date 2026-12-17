import { StyleSheet, Text, View } from "react-native";

import type { DailyForecast } from "@/api/weather";
import { WeatherIcon } from "@/components/weather-icon";
import { useUnits } from "@/storage/settings-context";
import { formatTemperature, formatWeekday } from "@/utils/format";

type Props = {
  day: DailyForecast;
};

export function ForecastDayRow({ day }: Props) {
  const { units } = useUnits();
  return (
    <View style={styles.row}>
      <Text style={styles.weekday}>{formatWeekday(day.date)}</Text>
      <WeatherIcon weatherCode={day.weatherCode} size={28} />
      <Text style={styles.temperatures}>
        {formatTemperature(day.maxTemp, units)} / {formatTemperature(day.minTemp, units)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#ccc",
  },
  weekday: {
    width: 40,
    fontSize: 16,
    fontWeight: "600",
  },
  temperatures: {
    flex: 1,
    fontSize: 16,
    textAlign: "right",
  },
});
