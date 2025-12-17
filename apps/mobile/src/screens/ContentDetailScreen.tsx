import { View, Text, StyleSheet } from "react-native";
import ContentMediaSwiper from "../components/ContentMediaSwiper";

export default function ContentDetailScreen({ route }: any) {
  const { content } = route.params;

  return (
    <View style={styles.container}>
      <ContentMediaSwiper content={content} />
      <View style={{ paddingHorizontal: 16 }}>
        <Text style={styles.title}>{content.title}</Text>
        <Text style={styles.desc}>{content.description}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },
  title: { fontSize: 25, fontWeight: "700" },
  desc: { marginTop: 10, fontSize: 15 },
});
