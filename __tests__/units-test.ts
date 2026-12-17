import AsyncStorage from "@react-native-async-storage/async-storage";

import { loadUnits, saveUnits } from "@/storage/units";

// The phone storage does not exist in Jest: the library gives a fake one that keeps data in memory.
jest.mock("@react-native-async-storage/async-storage", () =>
  require("@react-native-async-storage/async-storage/jest/async-storage-mock"),
);

beforeEach(async () => {
  await AsyncStorage.clear();
});

describe("loadUnits", () => {
  it("gives metric when nothing is saved", async () => {
    expect(await loadUnits()).toBe("metric");
  });

  it("gives back the saved units", async () => {
    await saveUnits("imperial");

    expect(await loadUnits()).toBe("imperial");
  });

  it("gives metric for an unknown saved value", async () => {
    await AsyncStorage.setItem("units", "kelvin");

    expect(await loadUnits()).toBe("metric");
  });

  it("gives metric when the storage cannot be read", async () => {
    jest.mocked(AsyncStorage.getItem).mockRejectedValueOnce(new Error("Storage is broken"));

    expect(await loadUnits()).toBe("metric");
  });
});
