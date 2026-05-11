// Based on shader https://reactbits.dev/backgrounds/iridescence
import { Canvas, Rect } from "@shopify/react-native-skia";
import React from "react";
import { View } from "react-native";
import { useDerivedValue, useSharedValue } from "react-native-reanimated";

export default function CanvasRect() {
  const size = useSharedValue({ width: 0, height: 0 });
  const width = useDerivedValue(() => size.value.width);
  const height = useDerivedValue(() => size.value.height);

  return (
    <View
      style={{ transform: [{ scale: 0.5 }], backgroundColor: "blue", flex: 1 }}
    >
      <Canvas style={{ flex: 1 }} onSize={size}>
        <Rect
          x={0}
          y={0}
          width={width}
          height={height}
          color="red"
          style="fill"
        ></Rect>
      </Canvas>
    </View>
  );
}
