// City search from Open-Meteo (https://open-meteo.com/en/docs/geocoding-api). No API key needed.

import { fetchOpenMeteo } from "@/api/open-meteo";
import type { City } from "@/api/weather";

const SEARCH_URL = "https://geocoding-api.open-meteo.com/v1/search";

// A found city. `region` tells apart cities with the same name, e.g. "Texas, United States".
export type CityResult = City & {
  id: number;
  region: string;
};

// The part of the Open-Meteo response that we use.
// Empty fields are not sent, and with nothing found there is no `results` at all.
type SearchResponse = {
  results?: {
    id: number;
    name: string;
    latitude: number;
    longitude: number;
    country?: string;
    admin1?: string; // state, region or province
  }[];
};

export function buildSearchUrl(name: string): string {
  const params = [
    `name=${encodeURIComponent(name)}`,
    "count=10",
    "language=en",
    "format=json",
  ];
  return `${SEARCH_URL}?${params.join("&")}`;
}

export async function searchCities(name: string): Promise<CityResult[]> {
  const data = await fetchOpenMeteo<SearchResponse>(buildSearchUrl(name), "City search");
  return (data.results ?? []).map((place) => ({
    id: place.id,
    name: place.name,
    latitude: place.latitude,
    longitude: place.longitude,
    region: [place.admin1, place.country].filter(Boolean).join(", "),
  }));
}
