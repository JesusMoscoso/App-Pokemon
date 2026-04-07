import { Pokemon } from "@/interfaces/IPokemon";
import React from "react";
import { View, StyleSheet, Dimensions } from "react-native";
import { Card } from "react-native-paper";

interface Props {
   pokemon: Pokemon;
}

const TarjetaPokemonJuego = ({ pokemon }: Props) => {
  return (
    <View style={styles.wrapper}>
      <Card style={styles.card}>
        <Card.Cover 
          source={{ uri: pokemon.image }} 
          style={styles.image} 
        />
      </Card>
    </View>
  );
};

export default TarjetaPokemonJuego;

const { width } = Dimensions.get("window"); // ancho de pantalla

const styles = StyleSheet.create({
  wrapper: {
    margin: 10,
    alignItems: "center", // centrar la tarjeta
  },
  card: {
    width: width * 0.6,   // 60% del ancho de la pantalla
    height: width * 0.6,  // cuadrada
    borderRadius: 15,
    overflow: "hidden",   // para que las esquinas redondeadas funcionen
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "contain", // mantiene la proporción de la imagen
  },
});