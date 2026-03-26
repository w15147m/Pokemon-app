import { pokemonApi } from "@/app/_services/pokemon.api";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Image, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function PokemonDetails() {
  const { name } = useLocalSearchParams<{ name: string }>();
  const router = useRouter();
  const [details, setDetails] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (name) {
      fetchDetails();
    }
  }, [name]);

  async function fetchDetails() {
    try {
      setLoading(true);
      const data = await pokemonApi.getPokemonDetails(
        `https://pokeapi.co/api/v2/pokemon/${name}`,
      );
      setDetails(data);
    } catch (error) {
      console.error("Error fetching pokemon details:", error);
    } finally {
      setLoading(false);
    }
  }

  if (loading || !details) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-white">
        <Text className="text-lg text-slate-500">Loading {name}...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1">
        <View className="items-center py-8">
          <View className="bg-slate-100 rounded-full p-6 shadow-sm">
            <Image
              source={{
                uri:
                  details.sprites.other?.["official-artwork"]?.front_default ||
                  details.sprites.front_default,
              }}
              className="w-64 h-64"
              resizeMode="contain"
            />
          </View>
        </View>

        <View className="px-6">
          <View className="flex-row gap-2 mb-6 justify-around w-full">
            <View>
              <Text className="text-2xl font-extrabold text-slate-900 capitalize leading-tight">
                {details.name}
              </Text>
            </View>
            {details.types.map((type: any) => (
              <View
                key={type.type.name}
                className="bg-slate-800 px-4 py-1.5 rounded-full"
              >
                <Text className="text-white font-bold capitalize">
                  {type.type.name}
                </Text>
              </View>
            ))}
          </View>

          <View className="bg-slate-50 rounded-3xl p-6">
            <Text className="text-xl font-bold text-slate-900 mb-4">
              Base Stats
            </Text>
            {details.stats.map((stat: any) => (
              <View key={stat.stat.name} className="flex-row items-center mb-3">
                <Text className="w-24 text-slate-500 capitalize font-medium">
                  {stat.stat.name}
                </Text>
                <Text className="w-10 text-slate-900 font-bold">
                  {stat.base_stat}
                </Text>
                <View className="flex-1 h-2 bg-slate-200 rounded-full ml-4 overflow-hidden">
                  <View
                    style={{ width: `${(stat.base_stat / 255) * 100}%` }}
                    className="h-full bg-slate-800"
                  />
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
