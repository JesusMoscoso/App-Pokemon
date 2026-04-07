import { Pokemon } from "@/interfaces/IPokemon";
import React from "react";
import { Card, Text } from "react-native-paper";
import { StyleSheet } from "react-native";

interface Props {
  pokemon: Pokemon;
}

const TarjetaPokemon = ({ pokemon }: Props) => {
  return (
    <Card style={styles.card}>
      <Card.Cover
        source={{ uri: pokemon.image }}
        style={styles.image}
      />
      <Card.Content>
        <Text style={styles.name}>{pokemon.name.toUpperCase()}</Text>
      </Card.Content>
    </Card>
  );
};

export default TarjetaPokemon;

const styles = StyleSheet.create({
  card: {
    width: 120,       // ancho compacto
    margin: 8,
    borderRadius: 10,
    elevation: 3,     // sombra ligera
  },
  image: {
    height: 100,      // alto compacto
    width: 100,
    alignSelf: "center",
    marginTop: 8,
  },
  name: {
    fontSize: 14,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 4,
  },
});