import { apiService } from "@/app/_common/services/api.service";

export const pokemonApi = {
  async getPokemonList(limit: number = 20, offset: number = 20) {
    return await apiService.fetch(
      `https://pokeapi.co/api/v2/pokemon/?limit=${limit}&offset=${offset}`
    );
  },
  async getPokemonDetails(url: string) {
    return await apiService.fetch(url);
  },
};
