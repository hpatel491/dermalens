
import React from "react";
import { View, Text, StyleSheet, ScrollView, Image } from "react-native";

export default function ResultsScreen({ route }) {
  const { results } = route.params;

  return (
    <ScrollView style={styles.container}>

      <View style={styles.banner}>
        <Image 
          source={require('../assets/dashboard_logo.png')}
          style={{ width: 360, height: 150 }} 
          resizeMode="contain"
        />
      </View>

      {results.map((item, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.title}>
            {index + 1}. {item.name} ({item.probability}%)
          </Text>
          <Text style={styles.description}>{item.description}</Text>
          <Text style={styles.otc}>💊 Suggested OTC: {item.otc}</Text>
          <Text style={styles.disclaimer}>{item.disclaimer}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ADE4E2",
  },
  banner: {
    backgroundColor: "#fffdfa",
    alignItems: "center",
    paddingVertical: 15,
    marginTop: 55,
    marginBottom: 7,
  },
  card: {
    backgroundColor: "#FFFFFF",
    margin: 12,
    padding: 15,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontFamily: "Helvetica",
    fontWeight: "bold",
    marginBottom: 6,
    color: "#333",
  },
  description: {
    fontSize: 14,
    fontFamily: "Helvetica",
    marginBottom: 8,
    color: "#444",
  },
  otc: {
    fontSize: 14,
    fontFamily: "Helvetica",
    color: "#008080",
    marginBottom: 6,
  },
  disclaimer: {
    fontSize: 12,
    fontFamily: "Helvetica",
    color: "#B00020",
    fontStyle: "italic",
  },
});
