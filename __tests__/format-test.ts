import { formatTemperature, formatWeekday, formatWindSpeed } from "@/utils/format";

describe("formatWeekday", () => {
  it("gives the short day name for a date", () => {
    expect(formatWeekday("2026-12-17")).toBe("Thu");
    expect(formatWeekday("2026-12-20")).toBe("Sun");
    expect(formatWeekday("2027-01-01")).toBe("Fri");
  });
});

describe("formatTemperature", () => {
  it("rounds to a whole number and adds the degree sign", () => {
    expect(formatTemperature(-2.6, "metric")).toBe("-3°");
    expect(formatTemperature(2.4, "metric")).toBe("2°");
  });

  it("shows 0° and not -0° for small minus values", () => {
    expect(formatTemperature(-0.4, "metric")).toBe("0°");
  });

  it("turns °C into °F for imperial units", () => {
    expect(formatTemperature(0, "imperial")).toBe("32°");
    expect(formatTemperature(100, "imperial")).toBe("212°");
    expect(formatTemperature(-2.6, "imperial")).toBe("27°");
  });
});

describe("formatWindSpeed", () => {
  it("rounds to a whole number and adds km/h", () => {
    expect(formatWindSpeed(12.4, "metric")).toBe("12 km/h");
  });

  it("turns km/h into mph for imperial units", () => {
    expect(formatWindSpeed(10, "imperial")).toBe("6 mph");
    expect(formatWindSpeed(12.4, "imperial")).toBe("8 mph");
  });
});
