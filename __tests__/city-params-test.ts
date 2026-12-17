import { DEFAULT_CITY } from "@/constants/default-city";
import { cityFromParams, cityToParams } from "@/utils/city-params";

const paris = { name: "Paris", latitude: 48.85341, longitude: 2.3488 };

describe("cityToParams", () => {
  it("turns the coordinates into text", () => {
    expect(cityToParams(paris)).toEqual({
      name: "Paris",
      latitude: "48.85341",
      longitude: "2.3488",
    });
  });
});

describe("cityFromParams", () => {
  it("gets back the same city", () => {
    expect(cityFromParams(cityToParams(paris))).toEqual(paris);
  });

  it("keeps negative coordinates", () => {
    const params = { name: "Paris", latitude: "33.66094", longitude: "-95.55551" };

    expect(cityFromParams(params)).toEqual({
      name: "Paris",
      latitude: 33.66094,
      longitude: -95.55551,
    });
  });

  it("gives the default city when there are no params (first start)", () => {
    expect(cityFromParams({})).toBe(DEFAULT_CITY);
  });

  it.each([
    ["no name", { latitude: "48.8", longitude: "2.3" }],
    ["empty coordinates", { name: "Paris", latitude: "", longitude: "" }],
    ["not a number", { name: "Paris", latitude: "abc", longitude: "2.3" }],
    ["latitude out of range", { name: "Paris", latitude: "91", longitude: "2.3" }],
    ["longitude out of range", { name: "Paris", latitude: "48.8", longitude: "-181" }],
    ["a list instead of one value", { name: "Paris", latitude: ["48.8", "1"], longitude: "2.3" }],
  ])("gives the default city for broken params: %s", (_case, params) => {
    expect(cityFromParams(params)).toBe(DEFAULT_CITY);
  });
});
