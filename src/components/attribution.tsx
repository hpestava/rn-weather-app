import { StyleSheet, Text } from "react-native";

// Small grey line under a list: where the data comes from (required by Open-Meteo).
export function Attribution({ text }: { text: string }) {
  return <Text style={styles.attribution}>{text}</Text>;
}

const styles = StyleSheet.create({
  attribution: {
    fontSize: 12,
    color: "#999",
    textAlign: "center",
    paddingVertical: 16,
  },
});
