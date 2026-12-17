import { buildSearchUrl, searchCities } from "@/api/geocoding";

import { fakeResponse, fetchMock, setUpFakeFetch } from "../test-utils/fake-fetch";

// A short Open-Meteo answer for "Paris" (2 of 10 results, only some of the fields).
const sampleResponse = {
  results: [
    {
      id: 2988507,
      name: "Paris",
      latitude: 48.85341,
      longitude: 2.3488,
      country_code: "FR",
      timezone: "Europe/Paris",
      country: "France",
      admin1: "Île-de-France Region",
    },
    {
      id: 4717560,
      name: "Paris",
      latitude: 33.66094,
      longitude: -95.55551,
      country_code: "US",
      timezone: "America/Chicago",
      country: "United States",
      admin1: "Texas",
    },
  ],
  generationtime_ms: 0.18,
};

setUpFakeFetch();

describe("buildSearchUrl", () => {
  it("asks for up to 10 cities in English", () => {
    expect(buildSearchUrl("Paris")).toBe(
      "https://geocoding-api.open-meteo.com/v1/search" +
        "?name=Paris&count=10&language=en&format=json",
    );
  });

  it("encodes spaces and letters outside English", () => {
    expect(buildSearchUrl("Łódź Kaliska")).toContain("name=%C5%81%C3%B3d%C5%BA%20Kaliska&");
  });
});

describe("searchCities", () => {
  it("calls Open-Meteo with the typed name", async () => {
    fetchMock.mockResolvedValue(fakeResponse(200, async () => sampleResponse));

    await searchCities("Paris");

    expect(fetchMock).toHaveBeenCalledWith(buildSearchUrl("Paris"));
  });

  it("turns the Open-Meteo answer into a list of cities with region and country", async () => {
    fetchMock.mockResolvedValue(fakeResponse(200, async () => sampleResponse));

    const cities = await searchCities("Paris");

    expect(cities).toEqual([
      {
        id: 2988507,
        name: "Paris",
        latitude: 48.85341,
        longitude: 2.3488,
        region: "Île-de-France Region, France",
      },
      {
        id: 4717560,
        name: "Paris",
        latitude: 33.66094,
        longitude: -95.55551,
        region: "Texas, United States",
      },
    ]);
  });

  it("skips the region parts that Open-Meteo does not send", async () => {
    const noRegion = {
      results: [{ id: 1, name: "Somewhere", latitude: 10, longitude: 20, country: "Nowhere" }],
    };
    fetchMock.mockResolvedValue(fakeResponse(200, async () => noRegion));

    const cities = await searchCities("Somewhere");

    expect(cities[0].region).toBe("Nowhere");
  });

  it("returns an empty list when nothing is found (Open-Meteo sends no results)", async () => {
    fetchMock.mockResolvedValue(fakeResponse(200, async () => ({ generationtime_ms: 0.08 })));

    await expect(searchCities("zzzzqq")).resolves.toEqual([]);
  });

  it("throws with the reason that Open-Meteo sends", async () => {
    const errorBody = { error: true, reason: "Parameter count must be between 1 and 100." };
    fetchMock.mockResolvedValue(fakeResponse(400, async () => errorBody));

    await expect(searchCities("Paris")).rejects.toThrow(
      "City search failed: Parameter count must be between 1 and 100.",
    );
  });

  it("throws when there is no internet", async () => {
    fetchMock.mockRejectedValue(new TypeError("Network request failed"));

    await expect(searchCities("Paris")).rejects.toThrow("Network request failed");
  });
});
