import { useEffect, useState, useCallback, useMemo } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import ContentCard from "../components/ContentCard";
import { getPublicContent } from "../api/content.api";
import { Content } from "../types/content";
import Animated, {
  useAnimatedScrollHandler,
  useSharedValue,
} from "react-native-reanimated";
import AnimatedNavbar from "../components/AnimatedNavbar";
import { colors } from "../constants/colors";

type ListItem = { type: "hero" } | { type: "navbar" } | Content;

export default function BrowseScreen({ navigation }: any) {
  const [data, setData] = useState<Content[]>([]);
  const scrollY = useSharedValue(0);

  const onScroll = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });

  useEffect(() => {
    getPublicContent().then(setData).catch(console.error);
  }, []);

  const listData: ListItem[] = useMemo(
    () => [{ type: "navbar" },{ type: "hero" }, ...data],
    [data]
  );

  const renderItem = useCallback(
    ({ item }: { item: ListItem }) => {
      if ("type" in item) {
        if (item.type === "hero") {
          return (
            <View style={styles.hero}>
              <Text style={styles.heroText}>Hii !</Text>
              <Text style={styles.heroBody}>What do you need?</Text>
              <View style={{marginTop:16, backgroundColor:colors.primary, height:120, borderRadius:8, padding:16, justifyContent:"center"}}>
                <Text style={{ color: colors.light,fontSize:24,fontWeight:600}}>Explore and find content.</Text>
              </View>
               <View style={{marginTop:16, backgroundColor:colors.red, height:120, borderRadius:8, padding:16, justifyContent:"center"}}>
                <Text style={{marginTop:8, color: colors.light,fontSize:24,fontWeight:600}}>Scan QR Code.</Text>
              </View>
            </View>
          );
        }

        if (item.type === "navbar") {
          return <AnimatedNavbar scrollY={scrollY} />;
        }
      }

      return (
        <ContentCard
          content={item}
          onPress={() =>
            navigation.navigate("ContentDetail", { content: item })
          }
        />
      );
    },
    [navigation, scrollY]
  );

  return (
    <Animated.FlatList
      data={listData}
      keyExtractor={(item, index) => {
        if ("type" in item) {
          return item.type;
        }
        return item._id ?? `content-${index}`;
      }}
      renderItem={renderItem}
      onScroll={onScroll}
      scrollEventThrottle={16}
      showsVerticalScrollIndicator={false}
      stickyHeaderIndices={[0]}
    />
  );
}

const styles = StyleSheet.create({
  hero: {
    height: 370,
    backgroundColor: colors.background,
    padding: 16,
  },
  heroText: { color: colors.dark, fontSize: 24, fontWeight: "600" },
  heroBody: { color: colors.dark, fontSize: 18, fontWeight: "400"},
  card: {
    height: 80,
    marginHorizontal: 16,
    marginVertical: 8,
    backgroundColor: colors.background,
    justifyContent: "center",
    paddingLeft: 16,
    borderRadius: 8,
  },
});
