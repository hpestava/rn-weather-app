// Weather data from Open-Meteo (https://open-meteo.com/en/docs). No API key needed.

import { fetchOpenMeteo } from "@/api/open-meteo";

const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";

export type City = {
  name: string;
  latitude: number;
  longitude: number;
};

export type CurrentWeather = {
  temperature: number;
  weatherCode: number;
  windSpeed: number;
  isDay: boolean;
};

export type DailyForecast = {
  date: string;
  weatherCode: number;
  maxTemp: number;
  minTemp: number;
};

export type Weather = {
  current: CurrentWeather;
  daily: DailyForecast[];
};

// The part of the Open-Meteo response that we request and use.
type ForecastResponse = {
  current: {
    temperature_2m: number;
    weather_code: number;
    wind_speed_10m: number;
    is_day: number; // 1 = day, 0 = night in that city
  };
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
  };
};

export function buildForecastUrl(latitude: number, longitude: number): string {
  const params = [
    `latitude=${latitude}`,
    `longitude=${longitude}`,
    "current=temperature_2m,weather_code,wind_speed_10m,is_day",
    "daily=weather_code,temperature_2m_max,temperature_2m_min",
    "forecast_days=7",
    "timezone=auto",
  ];
  return `${FORECAST_URL}?${params.join("&")}`;
}

export async function fetchWeather(city: City): Promise<Weather> {
  const url = buildForecastUrl(city.latitude, city.longitude);
  const data = await fetchOpenMeteo<ForecastResponse>(url, "Weather request");
  return toWeather(data);
}

function toWeather(data: ForecastResponse): Weather {
  const { current, daily } = data;
  return {
    current: {
      temperature: current.temperature_2m,
      weatherCode: current.weather_code,
      windSpeed: current.wind_speed_10m,
      isDay: current.is_day === 1,
    },
    daily: daily.time.map((date, i) => ({
      date,
      weatherCode: daily.weather_code[i],
      maxTemp: daily.temperature_2m_max[i],
      minTemp: daily.temperature_2m_min[i],
    })),
  };
}
