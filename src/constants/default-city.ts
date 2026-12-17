import type { City } from "@/api/weather";

// Shown until the user picks a city (city search comes in step 3).
export const DEFAULT_CITY: City = {
  name: "Warsaw",
  latitude: 52.23,
  longitude: 21.01,
};
