
import React, { useEffect, useRef } from "react";
import { View, Animated, Dimensions, StyleSheet } from "react-native";

const { width: screenWidth, height: screenHeight } = Dimensions.get("window");

export default function WelcomeScreen({ navigation }) {
  const paddingOuter = 100; 
  const paddingBetween = 0; 

  const baseLogoSize = 350;
  const maxLogoSize = 900;

  const computedMaxScale = Math.min(
    maxLogoSize / baseLogoSize,
    (screenWidth - 2 * paddingOuter) / baseLogoSize
  );

  const availableWidth =
    screenWidth - 2 * paddingOuter - baseLogoSize - paddingBetween;
  const wordmarkWidth = Math.max(100, availableWidth); 

  const centerX = screenWidth / 2;
  const centerY = screenHeight / 2;

  const totalComboWidth = baseLogoSize + paddingBetween + wordmarkWidth;
  const comboStartX = (screenWidth - totalComboWidth) / 2;

  const logoFinalCenterX = comboStartX + baseLogoSize / 2;
  const wordmarkFinalCenterX = paddingBetween + 5;

  const logoScale = useRef(new Animated.Value(1)).current;
  const logoTranslateX = useRef(new Animated.Value(0)).current;
  const wordTranslateX = useRef(new Animated.Value(0)).current;
  const wordOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const sequence = Animated.sequence([

      Animated.timing(logoScale, {
        toValue: computedMaxScale,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(logoScale, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),

      Animated.parallel([
        Animated.timing(logoTranslateX, {
          toValue: logoFinalCenterX - centerX,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(wordTranslateX, {
          toValue: wordmarkFinalCenterX - centerX,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(wordOpacity, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
      ]),

      Animated.delay(2000), 

      Animated.parallel([
        Animated.timing(wordTranslateX, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(wordOpacity, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(logoTranslateX, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
      ]),

      Animated.delay(1000), 

    ]);

    sequence.start(() => navigation.replace("Input"));
    return () => sequence.stop();
  }, [
    logoScale,
    logoTranslateX,
    wordTranslateX,
    wordOpacity,
    computedMaxScale,
    logoFinalCenterX,
    wordmarkFinalCenterX,
    navigation,
  ]);

  const logoInitialLeft = centerX - baseLogoSize / 2;
  const logoTop = centerY - baseLogoSize / 2;
  const wordInitialLeft = centerX - wordmarkWidth / 2;
  const wordTop = logoTop;

  return (
    <View style={styles.container}>
      <Animated.Image
        source={require("../assets/logo.png")}
        resizeMode="contain"
        style={[
          styles.imageAbsolute,
          {
            left: logoInitialLeft,
            top: logoTop,
            width: baseLogoSize,
            height: baseLogoSize,
            transform: [{ translateX: logoTranslateX }, { scale: logoScale }],
          },
        ]}
      />

      <Animated.Image
        source={require("../assets/logo_wordmark.png")}
        resizeMode="contain"
        style={[
          styles.imageAbsolute,
          {
            left: wordInitialLeft,
            top: wordTop,
            width: wordmarkWidth*5,
            height: baseLogoSize,
            opacity: wordOpacity,
            transform: [{ translateX: wordTranslateX }],
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFDFA",
  },
  imageAbsolute: {
    position: "absolute",
  },
});
