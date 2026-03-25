import { useEffect, useState } from "react";
import { ScrollView, Text, View } from "react-native";

interface NamedAPIResource {
  name: string;
  url: string;
}

export default function Index() {
  const [pokemons, setPokemons] = useState<NamedAPIResource[]>([]);
  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const response = await fetch(
        "https://pokeapi.co/api/v2/ability/?limit=20&offset=20",
      );
      const data = await response.json();
      console.log(data);
      setPokemons(data.results);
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
    <ScrollView>
      {pokemons.map((pokemon) => (
        <View key={pokemon.name}>
          <Text>{pokemon.url}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
