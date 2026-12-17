// The last city chosen on the search screen, saved on the phone and shown on the next start.

import AsyncStorage from "@react-native-async-storage/async-storage";

import type { City } from "@/api/weather";
import { cityToParams, toCity } from "@/utils/city-params";

const LAST_CITY_KEY = "lastCity";

// Nothing saved yet, broken data or a read error: null, and the app shows the default city.
export async function loadLastCity(): Promise<City | null> {
  try {
    const text = await AsyncStorage.getItem(LAST_CITY_KEY);
    if (text === null) return null;
    const data: unknown = JSON.parse(text);
    return typeof data === "object" && data !== null ? toCity({ ...data }) : null;
  } catch {
    return null;
  }
}

// Saved in the same text form as the screen params, so the same check reads it back.
export async function saveLastCity(city: City): Promise<void> {
  await AsyncStorage.setItem(LAST_CITY_KEY, JSON.stringify(cityToParams(city)));
}
