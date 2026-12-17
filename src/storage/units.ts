// The units the user chose on the settings screen, saved on the phone.

import AsyncStorage from "@react-native-async-storage/async-storage";

// metric = °C and km/h, imperial = °F and mph.
export type Units = "metric" | "imperial";

const DEFAULT_UNITS: Units = "metric";

const UNITS_KEY = "units";

// Nothing saved yet, an unknown value or a read error: the default units, so the app still opens.
export async function loadUnits(): Promise<Units> {
  try {
    const value = await AsyncStorage.getItem(UNITS_KEY);
    return value === "metric" || value === "imperial" ? value : DEFAULT_UNITS;
  } catch {
    return DEFAULT_UNITS;
  }
}

export async function saveUnits(units: Units): Promise<void> {
  await AsyncStorage.setItem(UNITS_KEY, units);
}
