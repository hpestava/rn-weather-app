// WMO weather codes used by Open-Meteo (https://open-meteo.com/en/docs, "WMO Weather interpretation codes").
import type { AndroidSymbol } from "expo-symbols";

export type WeatherInfo = {
  label: string;
  // Material Symbols name, shown with SymbolView from expo-symbols.
  icon: AndroidSymbol;
};

const WEATHER_CODES: Record<number, WeatherInfo> = {
  0: { label: "Clear sky", icon: "sunny" },
  1: { label: "Mainly clear", icon: "sunny" },
  2: { label: "Partly cloudy", icon: "partly_cloudy_day" },
  3: { label: "Overcast", icon: "cloud" },
  45: { label: "Fog", icon: "foggy" },
  48: { label: "Depositing rime fog", icon: "foggy" },
  51: { label: "Light drizzle", icon: "rainy" },
  53: { label: "Moderate drizzle", icon: "rainy" },
  55: { label: "Dense drizzle", icon: "rainy" },
  56: { label: "Light freezing drizzle", icon: "rainy_snow" },
  57: { label: "Dense freezing drizzle", icon: "rainy_snow" },
  61: { label: "Slight rain", icon: "rainy" },
  63: { label: "Moderate rain", icon: "rainy" },
  65: { label: "Heavy rain", icon: "rainy_heavy" },
  66: { label: "Light freezing rain", icon: "rainy_snow" },
  67: { label: "Heavy freezing rain", icon: "rainy_snow" },
  71: { label: "Slight snowfall", icon: "weather_snowy" },
  73: { label: "Moderate snowfall", icon: "weather_snowy" },
  75: { label: "Heavy snowfall", icon: "snowing_heavy" },
  77: { label: "Snow grains", icon: "weather_snowy" },
  80: { label: "Slight rain showers", icon: "rainy" },
  81: { label: "Moderate rain showers", icon: "rainy" },
  82: { label: "Violent rain showers", icon: "rainy_heavy" },
  85: { label: "Slight snow showers", icon: "weather_snowy" },
  86: { label: "Heavy snow showers", icon: "snowing_heavy" },
  95: { label: "Thunderstorm", icon: "thunderstorm" },
  96: { label: "Thunderstorm with slight hail", icon: "weather_hail" },
  99: { label: "Thunderstorm with heavy hail", icon: "weather_hail" },
};

// At night only these codes look different (moon instead of sun); the other icons have no sun.
const NIGHT_ICONS: Record<number, AndroidSymbol> = {
  0: "bedtime",
  1: "bedtime",
  2: "partly_cloudy_night",
};

const UNKNOWN_WEATHER: WeatherInfo = { label: "Unknown", icon: "help" };

export function getWeatherInfo(code: number, isDay = true): WeatherInfo {
  const info = WEATHER_CODES[code] ?? UNKNOWN_WEATHER;
  const nightIcon = NIGHT_ICONS[code];
  if (!isDay && nightIcon) {
    return { ...info, icon: nightIcon };
  }
  return info;
}
