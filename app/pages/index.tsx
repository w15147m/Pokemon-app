import {
  PokemonCard,
  PokemonDisplay,
} from "@/app/_common/components/PokemonCard";
import { pokemonApi } from "@/app/_services/pokemon.api";
import { useEffect, useState } from "react";
import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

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
            image:
              details.sprites.other?.["official-artwork"]?.front_default ||
              details.sprites.front_default,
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
      <ScrollView
        contentContainerStyle={{
          flexDirection: "row",
          flexWrap: "wrap",
          justifyContent: "center",
          paddingTop: 8,
          paddingBottom: 20,
        }}
      >
        {pokemons.map((pokemon) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
