import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Easing,
  ViewStyle,
  ScrollView,
} from "react-native";

interface NameDisplayProps {
  names: any[];
  style?: ViewStyle;
  animationType?: "bounce" | "typewriter" | "wave" | "color" | "fade";
  staggerDelay?: number; // Delay between animating each name
}

const NameDisplay: React.FC<NameDisplayProps> = ({
  names,
  style = {},
  animationType = "wave",
  staggerDelay = 300,
}) => {
  // Track animated values for each character of each name
  const animatedValuesRef = React.useRef<Animated.Value[][]>([]);
  const [displayedNames, setDisplayedNames] = useState<string[]>(
    animationType === "typewriter" ? names.map(() => "") : [...names]
  );

  // Initialize animated values for each character of each name
  useEffect(() => {
    // Create animated values for each character in each name
    animatedValuesRef.current = names.map((name) =>
      name.split("").map(() => new Animated.Value(0))
    );

    if (animationType === "typewriter") {
      // Reset displayed names
      setDisplayedNames(names.map(() => ""));

      // Start typewriter effect for each name with staggered delays
      names.forEach((name, nameIndex) => {
        let currentName = "";
        const typewriterDelay = setTimeout(() => {
          const typewriterInterval = setInterval(() => {
            if (currentName.length < name.length) {
              currentName += name[currentName.length];
              setDisplayedNames((prev) => {
                const newNames = [...prev];
                newNames[nameIndex] = currentName;
                return newNames;
              });
            } else {
              clearInterval(typewriterInterval);
            }
          }, 150);

          return () => clearInterval(typewriterInterval);
        }, nameIndex * staggerDelay);

        return () => clearTimeout(typewriterDelay);
      });
    } else {
      setDisplayedNames([...names]);

      // Create animation sequences for each name with staggered delays
      names.forEach((name, nameIndex) => {
        const characterAnimations = animatedValuesRef.current[nameIndex].map(
          (value, charIndex) => {
            return Animated.timing(value, {
              toValue: 1,
              duration: 500,
              delay: charIndex * 100,
              useNativeDriver: animationType !== "color",
              easing: Easing.bounce,
            });
          }
        );

        // Stagger the animation for each name
        setTimeout(() => {
          Animated.stagger(100, characterAnimations).start();
        }, nameIndex * staggerDelay);
      });
    }
  }, [names, animationType, staggerDelay]);

  const renderName = (name: string, nameIndex: number) => {
    return (
      <View key={`name-${nameIndex}`} style={styles.nameContainer}>
        {name.split("").map((char, charIndex) => {
          const animatedStyle: Animated.WithAnimatedObject<ViewStyle> = {};
          const animValue = animatedValuesRef.current[nameIndex]?.[charIndex];

          if (animValue) {
            switch (animationType) {
              case "bounce":
                animatedStyle["transform"] = [
                  {
                    translateY: animValue.interpolate({
                      inputRange: [0, 0.5, 1],
                      outputRange: [0, -20, 0],
                    }),
                  },
                ];
                break;
              case "wave":
                animatedStyle["transform"] = [
                  {
                    translateY: animValue.interpolate({
                      inputRange: [0, 0.2, 0.4, 0.6, 0.8, 1],
                      outputRange: [0, -10, 0, 10, 0, 0],
                    }),
                  },
                ];
                break;
              case "color":
                animatedStyle["backgroundColor"] = animValue.interpolate({
                  inputRange: [0, 0.2, 0.4, 0.6, 0.8, 1],
                  outputRange: [
                    "#FF5733",
                    "#33FF57",
                    "#3357FF",
                    "#F333FF",
                    "#33FFF5",
                    "#FFFF33",
                  ],
                });
                break;
              case "fade":
                animatedStyle["opacity"] = animValue;
                break;
            }
          }

          return (
            <Animated.Text
              key={`char-${nameIndex}-${charIndex}`}
              style={[styles.character, animatedStyle]}
            >
              {char}
            </Animated.Text>
          );
        })}
      </View>
    );
  };

  return (
    <View style={[styles.outerContainer, style]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={true}
      >
        {displayedNames.map((name, index) => renderName(name, index))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    // height: "50%",
    width: "100%",
  },
  scrollView: {
    width: "100%",
    height: "100%",
  },
  scrollContent: {
    alignItems: "center",
    paddingVertical: 16,
  },
  nameContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    marginVertical: 8,
    paddingHorizontal: 16,
  },
  character: {
    fontSize: 24,
    fontWeight: "bold",
    marginHorizontal: 2,
    color: "blue",
  },
});

export default NameDisplay;
