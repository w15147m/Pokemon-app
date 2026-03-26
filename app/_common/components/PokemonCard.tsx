import { Link } from "expo-router";
import { Image, Text, View } from "react-native";

export interface PokemonDisplay {
  id: number;
  name: string;
  image: string;
}

const bgColors = [
  "bg-red-200",
  "bg-blue-200",
  "bg-green-200",
  "bg-yellow-200",
  "bg-purple-200",
  "bg-pink-200",
  "bg-indigo-200",
  "bg-teal-200",
  "bg-orange-200",
];

export function PokemonCard({ pokemon }: { pokemon: PokemonDisplay }) {
  const bgColor = bgColors[pokemon.id % bgColors.length];
  const formattedId = pokemon.id.toString().padStart(3, "0");

  return (
    <Link
      href={{
        pathname: `/pages/PokemonDetails`,
        params: { name: pokemon.name },
      }}
      className={`w-[45%] m-2 rounded-2xl p-4 items-center ${bgColor}`}
    >
      <View className={`w-full  items-center justify-center`}>
        <Image
          source={{ uri: pokemon.image }}
          className="w-28 h-28 mb-2"
          resizeMode="contain"
        />
        <Text className="text-lg font-bold capitalize text-slate-800">
          {pokemon.name}
        </Text>
        <Text className="text-sm font-medium text-slate-600">
          {formattedId}
        </Text>
      </View>
    </Link>
  );
}
