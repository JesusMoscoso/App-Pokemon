import { Pokemon } from "@/interfaces/IPokemon";

export async function obtenerPokemones(): Promise<Pokemon[]> {
  try {
    const response = await fetch(
      "https://pokeapi.co/api/v2/pokemon?limit=1350&offset=0"
    );

    if (!response.ok) {
      throw new Error("Error al obtener los pokemones");
    }

    const data = await response.json(); // { results: [ {name, url} ] }

    // Construimos el array con id y URL de la imagen
    const pokemons: Pokemon[] = data.results.map((p: { name: string; url: string }, index: number) => ({
      id: index + 1,
      name: p.name,
      image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index + 1}.png`,
    }));

    return pokemons;
  } catch (e) {
    console.log("Error al obtener la respuesta de los pokemones: " + e);
    return [];
  }
}