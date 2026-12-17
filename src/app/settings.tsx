import { SymbolView } from "expo-symbols";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useUnits } from "@/storage/settings-context";
import type { Units } from "@/storage/units";

const UNIT_OPTIONS: { units: Units; label: string }[] = [
  { units: "metric", label: "Metric (°C, km/h)" },
  { units: "imperial", label: "Imperial (°F, mph)" },
];

export default function SettingsScreen() {
  const { units, setUnits } = useUnits();

  return (
    <View>
      <Text style={styles.sectionTitle}>UNITS</Text>
      {UNIT_OPTIONS.map((option) => (
        <OptionRow
          key={option.units}
          label={option.label}
          selected={option.units === units}
          onPress={() => setUnits(option.units)}
        />
      ))}
    </View>
  );
}

type OptionRowProps = {
  label: string;
  selected: boolean;
  onPress: () => void;
};

function OptionRow({ label, selected, onPress }: OptionRowProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
      accessibilityRole="radio"
      accessibilityState={{ checked: selected }}
    >
      <Text style={styles.label}>{label}</Text>
      {selected && (
        <SymbolView name={{ android: "check", web: "check" }} size={24} tintColor="#208AEF" />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: 13,
    color: "#666",
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 8,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    minHeight: 48,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#ddd",
  },
  pressed: {
    backgroundColor: "#eef5fd",
  },
  label: {
    fontSize: 17,
  },
});
