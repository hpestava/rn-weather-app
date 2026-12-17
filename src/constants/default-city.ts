import type { City } from "@/api/weather";

// Shown when the app starts, until the user picks a city on the search screen.
export const DEFAULT_CITY: City = {
  name: "Warsaw",
  latitude: 52.23,
  longitude: 21.01,
};
