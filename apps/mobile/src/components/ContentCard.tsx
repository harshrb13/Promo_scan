import { memo } from "react";
import { View, Text, Pressable, StyleSheet, Image } from "react-native";
import { Content } from "../types/content";

function ContentCard({
  content,
  onPress,
}: {
  content: Content;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      {content.image ? (
        <Image
          source={{ uri: content.image }}
          style={{ height: 200, borderRadius: 8, marginBottom: 10 }}
        />
      ) : (
        <Text>hii</Text>
      )}

      <Text style={styles.title}>{content.title}</Text>
      <Text numberOfLines={2} style={styles.desc}>
        {content.description}
      </Text>
    </Pressable>
  );
}

export default memo(ContentCard);

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: "#f9f9f9",
    marginBottom: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
  },
  desc: {
    marginTop: 6,
    color: "#555",
  },
});
