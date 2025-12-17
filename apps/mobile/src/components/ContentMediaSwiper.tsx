import {
  Dimensions,
  Image,
  View,
  Pressable,
  StyleSheet,
  useWindowDimensions,
} from "react-native";
import Carousel from "react-native-reanimated-carousel";
import { useState } from "react";
import VideoPlayer from "./VideoPlayer";

const HEIGHT = 240;

export default function ContentMedia({ content }: any) {
  const { width: windowWidth } = useWindowDimensions();
  const [play, setPlay] = useState(false);

  const hasImage = !!content.image;
  const hasVideo = !!content.video;

  // 👉 Only image
  if (hasImage && !hasVideo) {
    return (
      <Image
        source={{ uri: content.image }}
        style={styles.media}
        resizeMode="cover"
      />
    );
  }

  // 👉 Only video
  if (!hasImage && hasVideo) {
    return <VideoPlayer uri={content.video} play={play} />;
  }

  // 👉 Both image + video → swiper
  return (
    <Carousel
      width={windowWidth}
      height={HEIGHT}
      data={["image", "video"]}
      loop={false}
      pagingEnabled
      renderItem={({ item }) => {
        if (item === "image") {
          return (
            <Pressable style={{flex: 1,paddingHorizontal:8}} onPress={() => setPlay(false)}>
              <Image
                source={{ uri: content.image }}
                style={styles.media}
                resizeMode="cover"
              />
            </Pressable>
          );
        }

        return (
          <View style={styles.media}>
            <VideoPlayer uri={content.video} play={play} />
          </View>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  media: {
    width: "100%",
    height: HEIGHT,
    backgroundColor: "#ffffff",
    paddingHorizontal: 8,
    objectFit: "contain",
  },
});
