import { Pressable, StyleSheet, Text } from "react-native";

import type { CityResult } from "@/api/geocoding";

type Props = {
  city: CityResult;
  onPress: (city: CityResult) => void;
};

export function CityResultRow({ city, onPress }: Props) {
  return (
    <Pressable
      onPress={() => onPress(city)}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <Text style={styles.name}>{city.name}</Text>
      {city.region !== "" && <Text style={styles.region}>{city.region}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#ddd",
  },
  pressed: {
    backgroundColor: "#eef5fd",
  },
  name: {
    fontSize: 17,
  },
  region: {
    fontSize: 13,
    color: "#666",
    marginTop: 2,
  },
});
