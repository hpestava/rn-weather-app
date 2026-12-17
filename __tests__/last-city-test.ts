import AsyncStorage from "@react-native-async-storage/async-storage";

import { loadLastCity, saveLastCity } from "@/storage/last-city";

// The phone storage does not exist in Jest: the library gives a fake one that keeps data in memory.
jest.mock("@react-native-async-storage/async-storage", () =>
  require("@react-native-async-storage/async-storage/jest/async-storage-mock"),
);

const tokyo = { name: "Tokyo", latitude: 35.6895, longitude: 139.69171 };

beforeEach(async () => {
  await AsyncStorage.clear();
});

describe("loadLastCity", () => {
  it("gives null when nothing is saved", async () => {
    expect(await loadLastCity()).toBeNull();
  });

  it("gives back the saved city", async () => {
    await saveLastCity(tokyo);

    expect(await loadLastCity()).toEqual(tokyo);
  });

  it.each([
    ["not JSON", "Tokyo"],
    ["JSON null", "null"],
    ["no coordinates", '{"name":"Tokyo"}'],
    ["latitude out of range", '{"name":"Tokyo","latitude":"91","longitude":"139.7"}'],
  ])("gives null for broken saved data: %s", async (_case, text) => {
    await AsyncStorage.setItem("lastCity", text);

    expect(await loadLastCity()).toBeNull();
  });

  it("gives null when the storage cannot be read", async () => {
    jest.mocked(AsyncStorage.getItem).mockRejectedValueOnce(new Error("Storage is broken"));

    expect(await loadLastCity()).toBeNull();
  });
});
