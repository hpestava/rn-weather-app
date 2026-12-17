import { getWeatherInfo } from "@/api/weather-codes";

describe("getWeatherInfo", () => {
  it("gives a label and an icon for known weather codes", () => {
    expect(getWeatherInfo(0)).toEqual({ label: "Clear sky", icon: "sunny" });
    expect(getWeatherInfo(63)).toEqual({ label: "Moderate rain", icon: "rainy" });
    expect(getWeatherInfo(75)).toEqual({ label: "Heavy snowfall", icon: "snowing_heavy" });
  });

  it("shows a moon at night for clear and partly cloudy sky", () => {
    expect(getWeatherInfo(0, false)).toEqual({ label: "Clear sky", icon: "bedtime" });
    expect(getWeatherInfo(2, false)).toEqual({ label: "Partly cloudy", icon: "partly_cloudy_night" });
  });

  it("keeps the same icon at night when there is no sun in it", () => {
    expect(getWeatherInfo(63, false)).toEqual({ label: "Moderate rain", icon: "rainy" });
  });

  it("shows the day icon when isDay is true", () => {
    expect(getWeatherInfo(0, true)).toEqual({ label: "Clear sky", icon: "sunny" });
  });

  it("gives 'Unknown' for a code that is not in the table", () => {
    expect(getWeatherInfo(42)).toEqual({ label: "Unknown", icon: "help" });
  });
});
