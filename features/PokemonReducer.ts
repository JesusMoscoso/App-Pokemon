import { Pokemon } from "@/interfaces/IPokemon";
import { obtenerPokemones } from "@/services/PokemonService";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

interface PokemonState {
  lista: Pokemon[];
  loading: boolean;
  error: string | null;
}

const initialState: PokemonState = {
  lista: [],
  loading: false,
  error: null,
};

export const fetchPokemon = createAsyncThunk(
  "pokemones/fetchPokemones",
  async () => {
    const pokemones = await obtenerPokemones();
    return pokemones;
  },
);

export const pokemonSlice = createSlice({
  name: "pokemon",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      //get
      .addCase(fetchPokemon.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPokemon.fulfilled, (state, action) => {
        state.loading = false;
        state.lista = action.payload;
      })
      .addCase(fetchPokemon.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Error al cargar ";
      });
  },
});

export default pokemonSlice.reducer;
