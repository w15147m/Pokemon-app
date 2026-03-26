import {
  PokemonCard,
  PokemonDisplay,
} from "@/app/_common/components/PokemonCard";
import { pokemonApi } from "@/app/_services/pokemon.api";
import { useEffect, useState, useCallback } from "react";
import { FlatList, Text, View, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const [pokemons, setPokemons] = useState<PokemonDisplay[]>([]);
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const LIMIT = 20;

  useEffect(() => {
    fetchData(0);
  }, []);

  async function fetchData(currentOffset: number) {
    try {
      if (currentOffset === 0) setLoading(true);
      else setLoadingMore(true);

      const data = await pokemonApi.getPokemonList(LIMIT, currentOffset);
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

      setPokemons(prev => currentOffset === 0 ? detailedPokemons : [...prev, ...detailedPokemons]);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }

  const handleLoadMore = useCallback(() => {
    if (!loading && !loadingMore) {
      const nextOffset = offset + LIMIT;
      setOffset(nextOffset);
      fetchData(nextOffset);
    }
  }, [loading, loadingMore, offset]);

  if (loading && pokemons.length === 0) {
    return (
      <SafeAreaView className="flex-1 bg-slate-50 items-center justify-center">
        <ActivityIndicator size="large" color="#0f172a" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1 }} className="bg-slate-50">
      <View className="px-6 py-4">
        <Text className="text-3xl font-extrabold text-slate-900 tracking-tight">
          Pokédex
        </Text>
      </View>
      <FlatList
        data={pokemons}
        keyExtractor={(item) => `${item.id}-${item.name}`}
        numColumns={2}
        contentContainerStyle={{
          paddingHorizontal: 8,
          paddingBottom: 20,
        }}
        columnWrapperStyle={{ justifyContent: 'center' }}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        renderItem={({ item }) => (
          <PokemonCard pokemon={item} />
        )}
        ListFooterComponent={
          loadingMore ? (
            <View className="py-4 items-center">
              <ActivityIndicator color="#0f172a" />
            </View>
          ) : null
        }
      />
    </SafeAreaView>
  );
}
