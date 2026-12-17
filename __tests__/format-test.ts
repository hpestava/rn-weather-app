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
    expect(formatTemperature(-2.6)).toBe("-3°");
    expect(formatTemperature(2.4)).toBe("2°");
  });

  it("shows 0° and not -0° for small minus values", () => {
    expect(formatTemperature(-0.4)).toBe("0°");
  });
});

describe("formatWindSpeed", () => {
  it("rounds to a whole number and adds km/h", () => {
    expect(formatWindSpeed(12.4)).toBe("12 km/h");
  });
});
