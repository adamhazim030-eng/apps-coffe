import React from "react";
import { View, Text, StyleSheet, FlatList, Pressable, Image } from "react-native";

export default function HomeScreen({ navigation }) {
  const coffeeMenu = [
    { id: "1", name: "Latte", price: "RM 10.00", image: require("../assets/latte.jpg") },
    { id: "2", name: "Cappuccino", price: "RM 12.00", image: require("../assets/cappuccino.jpg") },
    { id: "3", name: "Espresso", price: "RM 8.00", image: require("../assets/espresso.jpg") },
    { id: "4", name: "Americano", price: "RM 9.00", image: require("../assets/americano.jpg") },
    { id: "5", name: "Spanish Latte", price: "RM 11.00", image: require("../assets/spanish-latte.jpg") },
  ];

  const renderItem = ({ item }) => (
    <Pressable 
      style={styles.card}
      onPress={() => navigation.navigate("Detail", { coffee: item })}
    >
      <Image source={item.image} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.coffeeName}>{item.name}</Text>
        <Text style={styles.price}>{item.price}</Text>
      </View>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home (Coffee Menu)</Text>
      <FlatList
        data={coffeeMenu}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 50,
    backgroundColor: "#F3E9DC",
  },
  title: {
    fontSize: 22,
    marginTop: 10,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 16,
    color: "#3B2A20",
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF9F2",
    padding: 12,
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E0D2C3",
    ShadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: 130,
    height: 90,
    borderRadius: 10,
  },
  info: {
    marginLeft: 12,
    flex: 1,
  },
  coffeeName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#3B2A20",
  },
  price: {
    marginTop: 6,
    fontSize: 14,
    color: "#6B5B4E",
    fontWeight: "700",
  },
  list: {
    marginTop: 10,
  },
});