// The chosen city travels from the search screen to the weather screen as screen params.
// Screen params are always strings, so the coordinates are turned into text and back.

import type { City } from "@/api/weather";

type CityParams = {
  name: string;
  latitude: string;
  longitude: string;
};

// What Expo Router gives a screen in useLocalSearchParams().
type ScreenParams = Record<string, string | string[] | undefined>;

export function cityToParams(city: City): CityParams {
  return {
    name: city.name,
    latitude: String(city.latitude),
    longitude: String(city.longitude),
  };
}

// No city in the params (the app has just started) or broken params: the fallback city.
export function cityFromParams(params: ScreenParams, fallback: City): City {
  return toCity(params) ?? fallback;
}

// The city from its text form (screen params or saved data), or null if something is missing or wrong.
export function toCity(params: Record<string, unknown>): City | null {
  const { name, latitude, longitude } = params;
  if (typeof name !== "string" || name === "") return null;

  const lat = toNumber(latitude);
  const lon = toNumber(longitude);
  if (lat === null || lon === null || Math.abs(lat) > 90 || Math.abs(lon) > 180) {
    return null;
  }
  return { name, latitude: lat, longitude: lon };
}

function toNumber(value: unknown): number | null {
  if (typeof value !== "string" || value.trim() === "") return null; // Number("") would be 0
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}
