import type { Units } from "@/storage/units";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// "2026-12-17" -> "Thu".
// The date is built from its parts on purpose: new Date("2026-12-17") is read as UTC midnight
// and in time zones behind UTC it becomes the previous day.
export function formatWeekday(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return WEEKDAYS[date.getDay()];
}

// Open-Meteo sends °C: for imperial units it is turned into °F first.
// metric: -2.6 -> "-3°", imperial: 0 -> "32°"
export function formatTemperature(celsius: number, units: Units): string {
  const value = units === "imperial" ? (celsius * 9) / 5 + 32 : celsius;
  return `${Math.round(value)}°`;
}

const MILES_IN_KM = 0.621371;

// Open-Meteo sends wind speed in km/h by default.
// metric: 12.4 -> "12 km/h", imperial: 12.4 -> "8 mph"
export function formatWindSpeed(kmPerHour: number, units: Units): string {
  if (units === "imperial") return `${Math.round(kmPerHour * MILES_IN_KM)} mph`;
  return `${Math.round(kmPerHour)} km/h`;
}
