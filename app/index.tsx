import { useEffect, useState } from "react";
import { ScrollView, Text, View, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface PokemonDisplay {
  name: string;
  image: string;
}

export default function Index() {
  const [pokemons, setPokemons] = useState<PokemonDisplay[]>([]);
  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon/?limit=20&offset=20",
      );
      const data = await response.json();
      const detailedPokemons = await Promise.all(
        data.results.map(async (pokemon: any) => {
          const res = await fetch(pokemon.url);
          const details = await res.json();
          return {
            name: pokemon.name,
            image: details.sprites.front_default, // main sprite
          };
        }),
      );
      console.log(detailedPokemons);
      setPokemons(detailedPokemons);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  }

  async function fetchPokemonInfo() {
    try {
      const response = await fetch(
        "https://pokeapi.co/api/v2/ability/?limit=20&offset=20",
      );
      const data = await response.json();
      setPokemons(data.results);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView>
        {/* <Stack.Screen options={{ title: "Home" }} /> */}
        {pokemons.map((pokemon) => (
          <View key={pokemon.name} style={{ padding: 10, alignItems: "center" }}>
            <Image 
              source={{ uri: pokemon.image }} 
              style={{ width: 100, height: 100 }} 
            />
            <Text style={{ marginTop: 8, fontSize: 16, textTransform: 'capitalize' }}>
              {pokemon.name}
            </Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
