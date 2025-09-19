import { useVideoPlayer, VideoView } from "expo-video";
import * as React from "react";
import { StyleSheet, View } from "react-native";
import { Tracker } from "./assets/components/tracker";

export default function App() {
  const videoViewRef = React.useRef(null);

  const player = useVideoPlayer(require("./assets/sample-video.mp4"));
  return (
    <View style={styles.container}>
      <VideoView
        ref={videoViewRef}
        style={{ width: "100%", aspectRatio: 9 / 16 }}
        player={player}
        nativeControls={false}
      />
      <Tracker player={player} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
