
import React, { useEffect } from "react";
import { View, Text, StyleSheet, ActivityIndicator, Image } from "react-native";
import { analyzeInput } from "../aiModel";

export default function TransitionScreen({ route, navigation }) {
  const { image, answers } = route.params;

  useEffect(() => {
    setTimeout(() => {
      const results = analyzeInput(answers, image);
      navigation.replace("Results", { results });
    }, 2000); 
  }, []);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#0ABAB5" />
      <Text style={styles.text}>Analyzing your skin condition...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ADE4E2",
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    marginTop: 20,
    fontSize: 18,
    fontFamily: "Helvetica",
    color: "#212121",
  },
});
