import React from "react";
import { View, Text, StyleSheet, Image, Pressable } from "react-native";

export default function SplashScreen({ navigation }) {
  return (
    <View style={styles.container}>
      {/* 3.5 Import & guna komponen <Image> */}
      <Image 
        source={require("../assets/coffee.png")} 
        style={styles.image}
      />

      <Text style={styles.title}>Coffee App</Text>

      {/* 3.6 Sediakan butang "Start" untuk menuju ke skrin Login */}
      <Pressable 
        style={styles.button} 
        onPress={() => navigation.replace("Login")}
      >
        <Text style={styles.buttonText}>Start</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F3E9DC",
    padding: 16,
  },
  image: {
    width: 150,
    height: 150,
    resizeMode: "contain",
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#3B2A20",
    marginBottom: 30,
  },
  button: {
    backgroundColor: "#6F4E37",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "800",
  },
});