import { useEffect, useState } from "react";
import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { pokemonApi } from "@/app/services/pokemon.api";
import { PokemonCard, PokemonDisplay } from "@/app/common/components/PokemonCard";

export default function Index() {
  const [pokemons, setPokemons] = useState<PokemonDisplay[]>([]);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const data = await pokemonApi.getPokemonList(20, 20);
      const detailedPokemons = await Promise.all(
        data.results.map(async (pokemon: any) => {
          const details = await pokemonApi.getPokemonDetails(pokemon.url);
          return {
            id: details.id,
            name: pokemon.name,
            image: details.sprites.other?.["official-artwork"]?.front_default || details.sprites.front_default,
          };
        }),
      );
      setPokemons(detailedPokemons);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', padding: 8 }}>
        {pokemons.map((pokemon) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
