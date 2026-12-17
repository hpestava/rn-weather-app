import { buildForecastUrl, fetchWeather } from "@/api/weather";
import { DEFAULT_CITY } from "@/constants/default-city";

// A short Open-Meteo answer (2 days instead of 7 to keep the test readable).
const sampleResponse = {
  current: {
    time: "2026-12-17T22:15",
    interval: 900,
    temperature_2m: -2.6,
    weather_code: 3,
    wind_speed_10m: 12.4,
    is_day: 0,
  },
  daily: {
    time: ["2026-12-17", "2026-12-18"],
    weather_code: [3, 61],
    temperature_2m_max: [-1.2, 2.4],
    temperature_2m_min: [-5.8, -0.9],
  },
};

// Fake fetch: the tests never go to the real network.
const fetchMock = jest.fn();
const originalFetch = globalThis.fetch;

beforeEach(() => {
  fetchMock.mockReset();
  globalThis.fetch = fetchMock;
});

afterAll(() => {
  globalThis.fetch = originalFetch;
});

// Only the parts of a fetch Response that our code reads.
function fakeResponse(status: number, readBody: () => Promise<unknown>): Response {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: readBody,
  } as Response;
}

describe("buildForecastUrl", () => {
  it("asks for current weather and a 7-day forecast for the given place", () => {
    expect(buildForecastUrl(52.23, 21.01)).toBe(
      "https://api.open-meteo.com/v1/forecast" +
        "?latitude=52.23&longitude=21.01" +
        "&current=temperature_2m,weather_code,wind_speed_10m,is_day" +
        "&daily=weather_code,temperature_2m_max,temperature_2m_min" +
        "&forecast_days=7&timezone=auto",
    );
  });
});

describe("fetchWeather", () => {
  it("calls Open-Meteo with the city coordinates", async () => {
    fetchMock.mockResolvedValue(fakeResponse(200, async () => sampleResponse));

    await fetchWeather(DEFAULT_CITY);

    expect(fetchMock).toHaveBeenCalledWith(
      buildForecastUrl(DEFAULT_CITY.latitude, DEFAULT_CITY.longitude),
    );
  });

  it("turns the Open-Meteo answer into current weather and a list of days", async () => {
    fetchMock.mockResolvedValue(fakeResponse(200, async () => sampleResponse));

    const weather = await fetchWeather(DEFAULT_CITY);

    expect(weather).toEqual({
      current: { temperature: -2.6, weatherCode: 3, windSpeed: 12.4, isDay: false },
      daily: [
        { date: "2026-12-17", weatherCode: 3, maxTemp: -1.2, minTemp: -5.8 },
        { date: "2026-12-18", weatherCode: 61, maxTemp: 2.4, minTemp: -0.9 },
      ],
    });
  });

  it("throws with the reason that Open-Meteo sends", async () => {
    const errorBody = { error: true, reason: "Latitude must be in range of -90 to 90°." };
    fetchMock.mockResolvedValue(fakeResponse(400, async () => errorBody));

    await expect(fetchWeather(DEFAULT_CITY)).rejects.toThrow(
      "Weather request failed: Latitude must be in range of -90 to 90°.",
    );
  });

  it("throws with the HTTP status when the error has no JSON body", async () => {
    const notJson = async () => {
      throw new SyntaxError("Unexpected token");
    };
    fetchMock.mockResolvedValue(fakeResponse(500, notJson));

    await expect(fetchWeather(DEFAULT_CITY)).rejects.toThrow(
      "Weather request failed: HTTP 500",
    );
  });

  it("throws when there is no internet", async () => {
    fetchMock.mockRejectedValue(new TypeError("Network request failed"));

    await expect(fetchWeather(DEFAULT_CITY)).rejects.toThrow("Network request failed");
  });
});
