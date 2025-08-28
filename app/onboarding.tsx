import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useRef, useState } from "react";
import { Dimensions, FlatList, Text, TouchableOpacity, View } from "react-native";

const { width } = Dimensions.get("window");
const ONBOARDING_KEY = "hasOnboarded";

type Slide = {
  key: string;
  title: string;
  description: string;
};

const slides: Slide[] = [
  {
    key: "one",
    title: "Your personal AI Trader",
    description:
      "Trade smarter with AI-driven insights and real-time market analysis.",
  },
  {
    key: "two",
    title: "Multiple Coins To Trade",
    description: "Access a wide range of cryptocurrencies and diversify.",
  },
  {
    key: "three",
    title: "You Ready?",
    description: "Start trading with AI-powered insights and unlock smarter decisions.",
  },
];

export default function Onboarding() {
  const listRef = useRef<FlatList<Slide>>(null);
  const [index, setIndex] = useState(0);

  const goTo = (i: number) => {
    listRef.current?.scrollToIndex({ index: i, animated: true });
    setIndex(i);
  };

  const onNext = () => {
    if (index < slides.length - 1) {
      goTo(index + 1);
    } else {
      onDone();
    }
  };

  const onSkip = () => onDone();

  const onDone = async () => {
    await AsyncStorage.setItem(ONBOARDING_KEY, "true");
    router.replace("/(tabs)");
  };

  const renderItem = ({ item }: { item: Slide }) => (
    <View style={{ width }} className="items-center justify-center bg-white px-6">
      <View className="w-full">
        <Text className="text-2xl font-semibold text-black mb-2">{item.title}</Text>
        <Text className="text-gray-600">{item.description}</Text>
      </View>
    </View>
  );

  return (
    <View className="flex-1 bg-white">
      <View className="pt-16 px-6">
        <TouchableOpacity onPress={onSkip} className="self-end px-3 py-1 rounded-full bg-gray-100">
          <Text className="text-gray-600">Skip</Text>
        </TouchableOpacity>
      </View>
      <View className="flex-1">
        <FlatList
          ref={listRef}
          data={slides}
          keyExtractor={(item) => item.key}
          renderItem={renderItem}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={(e) => {
            const newIndex = Math.round(e.nativeEvent.contentOffset.x / width);
            setIndex(newIndex);
          }}
        />
      </View>
      <View className="w-full px-6 pb-12 flex-row items-center justify-between">
        <View className="flex-row gap-2">
          {slides.map((s, i) => (
            <View
              key={s.key}
              className={`${i === index ? "bg-black w-6" : "bg-gray-300 w-2"} h-2 rounded-full`}
            />
          ))}
        </View>
        <TouchableOpacity onPress={onNext} className="w-12 h-12 rounded-full bg-black items-center justify-center">
          <Text className="text-white text-lg">›</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}


