import { useEffect, useMemo } from "react";
import { View, StyleSheet } from "react-native";
import { VideoView, useVideoPlayer } from "expo-video";

type VideoPlayerProps = {
  uri: string;
  play: boolean; 
};

export default function VideoPlayer({ uri, play }: VideoPlayerProps) {
  const player = useVideoPlayer(
    uri,
    useMemo(
      () => (player) => {
        player.loop = false;     
        player.pause();          
      },
      []
    )
  );


  useEffect(() => {
    if (play) {
      player.play();
    } else {
      player.pause();
    }
  }, [play, player]);

  return (
    <View style={styles.container}>
      <VideoView
        player={player}
        style={styles.video}
        nativeControls
        allowsPictureInPicture
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: "100%",
    backgroundColor: "#ffffff",
  },
  video: {
    width: "100%",
    height: "100%",
    objectFit: "contain",
  },
});
