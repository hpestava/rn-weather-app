const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// "2026-12-17" -> "Thu".
// The date is built from its parts on purpose: new Date("2026-12-17") is read as UTC midnight
// and in time zones behind UTC it becomes the previous day.
export function formatWeekday(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return WEEKDAYS[date.getDay()];
}

// -2.6 -> "-3°"
export function formatTemperature(value: number): string {
  return `${Math.round(value)}°`;
}

// 12.4 -> "12 km/h" (Open-Meteo sends wind speed in km/h by default)
export function formatWindSpeed(value: number): string {
  return `${Math.round(value)} km/h`;
}
