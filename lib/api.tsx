import { PokemonDetail, PokemonListResponse, PokemonListResult } from "@/types";

// URL base de la PokeAPI
const BASE_URL = "https://pokeapi.co/api/v2";

// Función para obtener la lista (limitada a 25 como pediste)
export async function getPokemons(limit = 25): Promise<PokemonListResult[]> {
  try {
    const res = await fetch(`${BASE_URL}/pokemon?limit=${limit}`);
    if (!res.ok) throw new Error("Error al obtener los pokemones");
    const data: PokemonListResponse = await res.json();
    return data.results;
  } catch (error) {
    console.error(error);
    return [];
  }
}

// Función para obtener el detalle de UN pokemon por su ID
export async function getPokemon(id: string): Promise<PokemonDetail | null> {
  try {
    const res = await fetch(`${BASE_URL}/pokemon/${id}`);
    if (!res.ok) return null;
    return res.json();
  } catch (error) {
    console.error(error);
    return null;
  }
}
