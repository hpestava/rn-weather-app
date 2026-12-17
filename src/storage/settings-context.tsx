// Settings shared by all screens (React Context): the units and the city to show on start.
// They are read from the phone once, when the app starts.

import { createContext, use, useEffect, useState, type ReactNode } from "react";

import type { City } from "@/api/weather";
import { DEFAULT_CITY } from "@/constants/default-city";
import { loadLastCity } from "@/storage/last-city";
import { loadUnits, saveUnits, type Units } from "@/storage/units";

type Saved = {
  units: Units;
  startCity: City;
};

type Settings = Saved & {
  setUnits: (units: Units) => void;
};

const SettingsContext = createContext<Settings | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState<Saved | null>(null);

  useEffect(() => {
    // The load functions never fail: they give the default values instead.
    Promise.all([loadUnits(), loadLastCity()]).then(([units, lastCity]) => {
      setSaved({ units, startCity: lastCity ?? DEFAULT_CITY });
    });
  }, []);

  // Screens wait for the saved settings (a few milliseconds),
  // so they do not show °C first and then switch to °F.
  if (saved === null) return null;

  function setUnits(units: Units) {
    setSaved((current) => (current === null ? current : { ...current, units }));
    // If saving fails, the screens still show the new units; only the next start shows the old ones.
    saveUnits(units).catch(() => {});
  }

  return <SettingsContext value={{ ...saved, setUnits }}>{children}</SettingsContext>;
}

function useSettings(): Settings {
  const settings = use(SettingsContext);
  if (settings === null) throw new Error("useSettings must be used inside SettingsProvider");
  return settings;
}

export function useUnits(): Pick<Settings, "units" | "setUnits"> {
  const { units, setUnits } = useSettings();
  return { units, setUnits };
}

// The last chosen city, or the default city on the first start.
export function useStartCity(): City {
  return useSettings().startCity;
}
