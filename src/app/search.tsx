import { router } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text, TextInput, View } from "react-native";

import { searchCities, type CityResult } from "@/api/geocoding";
import { Attribution } from "@/components/attribution";
import { CityResultRow } from "@/components/city-result-row";
import { saveLastCity } from "@/storage/last-city";
import { cityToParams } from "@/utils/city-params";

const MIN_LETTERS = 2; // Open-Meteo finds nothing for 1 letter
const TYPING_DELAY_MS = 400; // search only when the user stops typing

type SearchState =
  | { status: "loading" }
  | { status: "error" }
  | { status: "ready"; cities: CityResult[] };

export default function SearchScreen() {
  const [query, setQuery] = useState("");
  const [state, setState] = useState<SearchState>({ status: "loading" });
  const name = query.trim();

  useEffect(() => {
    if (name.length < MIN_LETTERS) return;
    let active = true; // ignore the answer if the user typed more letters before it came
    const timer = setTimeout(() => {
      searchCities(name)
        .then((cities) => {
          if (active) setState({ status: "ready", cities });
        })
        .catch(() => {
          if (active) setState({ status: "error" });
        });
    }, TYPING_DELAY_MS);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [name]);

  function changeQuery(text: string) {
    setQuery(text);
    setState({ status: "loading" });
  }

  // Back to the weather screen (not a second one on top), with the chosen city.
  function chooseCity(city: CityResult) {
    // Saved for the next start. If saving fails, the city is still shown now.
    saveLastCity(city).catch(() => {});
    router.dismissTo({ pathname: "/", params: cityToParams(city) });
  }

  return (
    <View style={styles.screen}>
      <TextInput
        style={styles.input}
        value={query}
        onChangeText={changeQuery}
        placeholder="City name"
        autoFocus
        autoCorrect={false}
        returnKeyType="search"
      />
      <SearchResults name={name} state={state} onChoose={chooseCity} />
    </View>
  );
}

type ResultsProps = {
  name: string;
  state: SearchState;
  onChoose: (city: CityResult) => void;
};

function SearchResults({ name, state, onChoose }: ResultsProps) {
  if (name.length < MIN_LETTERS) {
    return <Text style={styles.message}>Type at least {MIN_LETTERS} letters</Text>;
  }
  if (state.status === "loading") {
    return <ActivityIndicator style={styles.loader} />;
  }
  if (state.status === "error") {
    return <Text style={styles.message}>Could not search cities</Text>;
  }
  if (state.cities.length === 0) {
    return <Text style={styles.message}>No cities found</Text>;
  }
  return (
    <FlatList
      data={state.cities}
      keyExtractor={(city) => String(city.id)}
      renderItem={({ item }) => <CityResultRow city={item} onPress={onChoose} />}
      keyboardShouldPersistTaps="handled" // the first tap chooses a city, not only hides the keyboard
      ListFooterComponent={<Attribution text="Location data based on GeoNames" />}
    />
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  input: {
    margin: 16,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 17,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
  },
  message: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginTop: 24,
  },
  loader: {
    marginTop: 24,
  },
});
