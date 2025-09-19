import { StyleSheet, View } from "react-native";
import {
  Gesture,
  GestureDetector,
  GestureHandlerRootView,
} from "react-native-gesture-handler";
import Animated, {
  clamp,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";

export const Tracker = ({ player }) => {
  const width = useSharedValue(0);
  const translationX = useSharedValue(0);
  const prevTranslationX = useSharedValue(0);

  const animatedStyles = useAnimatedStyle(() => ({
    transform: [{ translateX: translationX.value }],
  }));

  const preciseSeekTo = (proportion) => {
    if (player) {
      player.currentTime = player.duration * proportion;
    }
  };

  const pan = Gesture.Pan()
    .minDistance(1)
    .onStart(() => {
      prevTranslationX.value = translationX.value;
    })
    .onUpdate((event) => {
      const maxTranslateX = width.value - 3 - 20;

      translationX.value = clamp(
        prevTranslationX.value + event.translationX,
        0,
        maxTranslateX
      );

      scheduleOnRN(preciseSeekTo, translationX.value / maxTranslateX);
    });

  return (
    <GestureHandlerRootView style={styles.container}>
      <GestureDetector gesture={pan}>
        <View
          style={[styles.tracker]}
          onLayout={(event) => {
            width.value = event.nativeEvent.layout.width;
          }}
        >
          <View style={[styles.trackerBorder]}>
            <Animated.View style={[animatedStyles, styles.thumb]} />
          </View>
        </View>
      </GestureDetector>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
  },
  thumb: {
    position: "absolute",
    top: -2,
    left: 0,
    width: 3,
    height: 29,
    backgroundColor: "white",
    borderRadius: 20,
  },
  tracker: {
    width: "100%",
    height: 30,
    backgroundColor: "dimgray",
    borderRadius: 3,
  },
  trackerBorder: {
    width: "100%",
    height: 30,
    borderRadius: 3,
    borderColor: "black",
    borderWidth: 2,
    borderLeftWidth: 10,
    borderRightWidth: 10,
  },
});
