import { StyleSheet, StatusBar, View, Image, Text } from "react-native";
import Animated, {
  SharedValue,
  useAnimatedStyle,
  useDerivedValue,
  withTiming,
} from "react-native-reanimated";
import { colors } from "../constants/colors";

const NAVBAR_HEIGHT = 64
;
const SCROLL_THRESHOLD = 10;

type Props = {
  scrollY: SharedValue<number>;
};

export default function AnimatedNavbar({ scrollY }: Props) {
  const isScrolled = useDerivedValue(() => {
    return scrollY.value > SCROLL_THRESHOLD ? 1 : 0;
  });

  const containerStyle = useAnimatedStyle(() => ({
    backgroundColor: withTiming(
      isScrolled.value ? "#ffffff" : colors.background,
      { duration: 250 }
    ),
  }));

  const titleStyle = useAnimatedStyle(() => ({
    color: withTiming(
      isScrolled.value ? "#000000" : "#ffffff",
      { duration: 250 }
    ),
  }));

  return (
    <Animated.View style={[styles.container, containerStyle]}>
      {/* <StatusBar translucent backgroundColor="transparent" /> */}
      <Animated.View>
        <View style={{ flexDirection:"row", alignItems: "center"}}>
          <Image style={{height:42,width:42}} source={require("../../assets/logo1.png")} />
          <Text style={{ marginLeft: 8,textTransform:"uppercase",width:"100%" }}>
            Re-Verse
          </Text>
        </View>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: NAVBAR_HEIGHT + 24,
    paddingTop: 40,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
  },
});
