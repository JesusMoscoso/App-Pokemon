import TarjetaPokemon from "@/components/TarjetaPokemon";
import { fetchPokemon } from "@/features/PokemonReducer";
import { AppDispatch, RootState } from "@/store/store";
import { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, TextInput, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";

export default function HomeScreen() {
  const dispatch: AppDispatch = useDispatch();
  const [busqueda, setBusqueda] = useState("");

  useEffect(() => {
    dispatch(fetchPokemon());
  }, []);

  const lista = useSelector((state: RootState) => state.pokemon.lista);

  const listaFiltrada = lista.filter((pokemon) =>
    pokemon.name.toLowerCase().includes(busqueda.toLowerCase()),
  );

  if (lista.length === 0) {
    return (
      <Text style={{ textAlign: "center", marginTop: 50 }}>
        Cargando Pokémon...
      </Text>
    );
  }

  return (
    <View>
      <TextInput
        placeholder="Buscar Pokémon..."
        style={styles.input}
        value={busqueda}
        onChangeText={setBusqueda}
      />

      <FlatList
        data={listaFiltrada}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <TarjetaPokemon pokemon={item} />}
        numColumns={3}
        contentContainerStyle={styles.container}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 2,
  },
  input: {
  backgroundColor: "#eee",
  margin: 10,
  padding: 10,
  borderRadius: 10,
}
});

