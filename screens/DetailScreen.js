import React from "react";
import { View, Text, StyleSheet, Pressable, Image, Alert } from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import { useCart } from "../CartContext";

export default function DetailScreen({ route, navigation }) {
  const { coffee } = route.params || {};
  const { addToCart } = useCart();

  const handleBuy = () => {
    if (!coffee) return Alert.alert("Info", "Tiada kopi dipilih.");
    Alert.alert("Confirm Buy", `Beli ${coffee.name} dengan harga ${coffee.price}?`, [
      { text: "Cancel", style: "cancel" },
      { text: "Buy", onPress: () => Alert.alert("Berjaya", `${coffee.name} telah dibeli.`) },
    ]);
  };

  const handleAddToCart = () => {
    if (!coffee) return Alert.alert("Info", "Tiada kopi dipilih.");
    addToCart(coffee);
    Alert.alert("Cart", `${coffee.name} ditambah ke Cart.`);
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Pressable style={styles.backIcon} onPress={() => navigation.goBack()}>
          <FontAwesome name="caret-left" size={24} color="#3B2A20" />
        </Pressable>
        <Text style={[styles.title, styles.centerTitle]}>Coffee Detail</Text>
      </View>

      <View style={styles.detailCard}>
        <Image 
          source={coffee?.image ? coffee.image : require("../assets/latte.jpg")} 
          style={styles.image} 
        />
        
        <Text style={styles.name}>{coffee?.name ?? "Nama kopi tidak tersedia"}</Text>
        <Text style={styles.price}>{coffee?.price ?? "-"}</Text>
        
        <Text style={styles.description}>
          Kopi ini sesuai untuk dinikmati pada bila-bila masa.
        </Text>

        <View style={styles.actionRow}>
          <Pressable style={[styles.actionBtn, styles.buyBtn]} onPress={handleBuy}>
            <Text style={styles.buyText}>Buy</Text>
          </Pressable>

          <Pressable style={[styles.actionBtn, styles.cartBtn]} onPress={handleAddToCart}>
            <Text style={styles.cartText}>Add to Cart</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "stretch",
    padding: 16,
    backgroundColor: "#F3E9DC",
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  backIcon: {
    width: 48,
    marginTop: 50,
    justifyContent: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "800",
    color: "#3B2A20",
    textAlign: "center",
    marginTop: 50,
  },
  centerTitle: {
    flex: 1,
    textAlign: "center",
    marginRight: 48,
  },
  detailCard: {
    backgroundColor: "#FFF9F2",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E0D2C3",
    padding: 14,
    width: "100%",
  },
  image: {
    width: "100%",
    height: 200,
    resizeMode: "contain",
    borderRadius: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E0D2C3",
  },
  name: {
    fontSize: 18,
    fontWeight: "700",
    color: "#3B2A20",
    marginBottom: 6,
  },
  price: {
    fontSize: 16,
    color: "#6B5B4E",
    marginBottom: 12,
    fontWeight: "700",
  },
  description: {
    fontSize: 14,
    color: "#6B5B4E",
    textAlign: "center",
    marginBottom: 14,
    lineHeight: 20,
  },
  actionRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 4,
  },
  actionBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    borderWidth: 1,
  },
  buyBtn: {
    backgroundColor: "#3B2A20",
    borderColor: "#3B2A20",
  },
  cartBtn: {
    backgroundColor: "#FFF9F2",
    borderColor: "#3B2A20",
  },
  buyText: {
    color: "#FFF9F2",
    fontWeight: "800",
  },
  cartText: {
    color: "#3B2A20",
    fontWeight: "800",
  },
});