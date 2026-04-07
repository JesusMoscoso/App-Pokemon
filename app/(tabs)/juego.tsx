import TarjetaPokemonJuego from "@/components/TarjetaPokemonJuego";
import { fetchPokemon } from "@/features/PokemonReducer";
import { AppDispatch, RootState } from "@/store/store";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Button } from "react-native-paper";
import { useDispatch, useSelector } from "react-redux";

const Juego = () => {
  const dispatch: AppDispatch = useDispatch();

  const lista = useSelector((state: RootState) => state.pokemon.lista);

  const [pokemonCorrecto, setPokemonCorrecto] = useState<any>(null);

  const [opciones, setOpciones] = useState<string[]>([]);

  const [contador, setContador] = useState<number>(0);

  const [mensaje, setMensaje] = useState<string | null>(null);

  const incrementar = () => setContador((prev) => prev + 1);

  // cargar pokemon una vez
  useEffect(() => {
    dispatch(fetchPokemon());
  }, []);

  // crear primera ronda cuando haya datos
  useEffect(() => {
    if (lista.length >= 4) {
      generarNuevaRonda();
    }
  }, [lista]);

  const generarNuevaRonda = () => {
    if (!lista || lista.length === 0) return;
    const conImagen = lista.filter(
      (p) => p.image && p.image !== "" && p.image.startsWith("http"),
    );

    if (conImagen.length < 4) return;

    const mezclados = [...conImagen].sort(() => Math.random() - 0.5);
    const seleccionados = mezclados.slice(0, 4);
    const correcto = seleccionados[Math.floor(Math.random() * 4)];

    setPokemonCorrecto(correcto);

    setOpciones(
      seleccionados.map((p) => p.name).sort(() => Math.random() - 0.5),
    );
  };

  const chequearRespuesta = (nombre: string) => {
    if (nombre === pokemonCorrecto.name) {
      incrementar();

      setMensaje("Correcto");
    } else {
      setMensaje(`Incorrecto Era ${pokemonCorrecto.name}`);
    }

    // pasar a siguiente ronda
    setTimeout(() => {
      setMensaje(null);

      generarNuevaRonda();
    }, 1200);
  };

  // loading inicial
  if (lista.length === 0) {
    return <Text style={styles.cargando}>Cargando Pokémon...</Text>;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.puntos}>Puntos: {contador}</Text>

      <Text style={styles.titulo}>¿Quién es ese Pokémon?</Text>

      {/* mensaje automatico */}
      {mensaje && (
        <View style={styles.toast}>
          <Text style={styles.toastTexto}>{mensaje}</Text>
        </View>
      )}

      {/* tarjeta solo si hay imagen */}
      {pokemonCorrecto?.image ? (
        <TarjetaPokemonJuego
          key={pokemonCorrecto.name}
          pokemon={pokemonCorrecto}
        />
      ) : (
        <Text style={{ marginVertical: 20 }}>Cargando imagen...</Text>
      )}

      <View style={styles.opcionesContainer}>
        {opciones.map((nombre) => (
          <Button
            key={nombre}
            mode="contained"
            style={styles.boton}
            contentStyle={{
              paddingVertical: 12,
            }}
            onPress={() => chequearRespuesta(nombre)}
            disabled={mensaje !== null}
          >
            {nombre.toUpperCase()}
          </Button>
        ))}
      </View>
    </View>
  );
};

export default Juego;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f0f8ff",
    justifyContent: "center",
    alignItems: "center",
  },

  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
    color: "#333",
  },

  puntos: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#ff4500",
  },

  toast: {
    backgroundColor: "#000000cc",

    paddingHorizontal: 18,

    paddingVertical: 8,

    borderRadius: 12,

    marginBottom: 12,
  },

  toastTexto: {
    color: "white",

    fontSize: 16,

    fontWeight: "bold",
  },

  opcionesContainer: {
    width: "100%",

    marginTop: 20,
  },

  boton: {
    marginVertical: 8,

    borderRadius: 10,

    backgroundColor: "#1e0ff0",
  },

  cargando: {
    textAlign: "center",

    marginTop: 50,

    fontSize: 18,
  },
});
