import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
  PixelRatio,
} from "react-native";

const { width, height } = Dimensions.get("window");

// Constants for padding and bounded area
const PADDING_INCHES = 2;
const PADDING_DP = PADDING_INCHES * PixelRatio.get() * 160; // 160 DPI base
const BOUNDED_WIDTH = width - 2 * PADDING_DP;
const BOUNDED_HEIGHT = height - 2 * PADDING_DP;

// Define props interface
interface NameDancerProps {
  names: string[];
}

const NameDancer: React.FC<NameDancerProps> = ({ names }) => {
  // Type the ref for Animated.ValueXY array
  const animatedValues = useRef<Animated.ValueXY[]>(
    names.map(() => new Animated.ValueXY({ x: PADDING_DP, y: PADDING_DP }))
  ).current;

  useEffect(() => {
    const animations = animatedValues.map((animatedValue) => {
      const animate = () => {
        const targetX = PADDING_DP + Math.random() * BOUNDED_WIDTH;
        const targetY = PADDING_DP + Math.random() * BOUNDED_HEIGHT;

        Animated.spring(animatedValue, {
          toValue: { x: targetX, y: targetY },
          friction: 7,
          tension: 20,
          useNativeDriver: true,
        }).start(() => animate()); // Recursively call for continuous motion
      };

      animate();
      return animate; // Return for potential cleanup
    });

    // Cleanup to stop animations
    return () => {
      animatedValues.forEach((val) => val.stopAnimation());
    };
  }, [animatedValues]);

  return (
    <View style={styles.container}>
      {names.map((name, index) => (
        <Animated.View
          key={index}
          style={[styles.nameContainer, animatedValues[index].getLayout()]}
        >
          <Text style={styles.nameText}>{name}</Text>
        </Animated.View>
      ))}
    </View>
  );
};

// Styles with TypeScript-compatible StyleSheet
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ADD8E6", // Light blue
  },
  nameContainer: {
    position: "absolute" as const, // Type assertion for literal value
  },
  nameText: {
    fontSize: 20,
    fontWeight: "bold" as const,
    color: "#333",
  },
});

export default NameDancer;
