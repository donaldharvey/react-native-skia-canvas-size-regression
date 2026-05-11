import React from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { AsyncSkia } from "../components/async-skia";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

const CanvasRect = React.lazy(() => import("../components/CanvasRect"));

export default function Page() {
  return (
    <View style={{ flex: 1 }}>
      <React.Suspense fallback={<ActivityIndicator />}>
        <AsyncSkia />
        <CanvasRect />
      </React.Suspense>
    </View>
  );
}
