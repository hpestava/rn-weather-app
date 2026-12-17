import { SymbolView } from "expo-symbols";

import { getWeatherInfo } from "@/api/weather-codes";

type Props = {
  weatherCode: number;
  size: number;
  isDay?: boolean; // night shows a moon for clear and partly cloudy sky
};

// Material Symbols icon for a WMO weather code (Android and web; the app targets Android).
export function WeatherIcon({ weatherCode, size, isDay = true }: Props) {
  const { icon } = getWeatherInfo(weatherCode, isDay);
  return <SymbolView name={{ android: icon, web: icon }} size={size} tintColor="#208AEF" />;
}
