import React from "react";
import { View, Text, StyleSheet, FlatList, Pressable, Image, Alert } from "react-native";
import { FontAwesome } from "@expo/vector-icons";
import { useCart } from "../CartContext";

function getPrice(price) {
    return Number(price.replace("RM ", ""));
}

export default function ProfileScreen({ route, navigation }) {
    const username = route?.params?.username;
    const { cartItems, updateQuantity, removeFromCart, clearCart } = useCart();
    const total = cartItems.reduce((sum, item) => sum + getPrice(item.price) * item.quantity, 0);

    const handleCheckout = () => {
        Alert.alert("Confirm Buy", `Jumlah pesanan RM ${total.toFixed(2)}?`, [
            { text: "Cancel", style: "cancel" },
            {
                text: "Buy", onPress: () => {
                    clearCart();
                    Alert.alert("Berjaya", "Pesanan anda telah dibuat.");
                }
            },
        ]);
    };

    const profileMenu = [
        { id: "1", title: "Account Settings" },
        { id: "2", title: "Notification" },
        { id: "3", title: "Logout" },
    ];

    const handlePress = (item) => {
        if (item.title === "Logout") navigation.replace("Login");
        else Alert.alert("Info", `${item.title} ditekan`);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Profile</Text>
            <View style={styles.headerCard}>
                <Image source={require("../assets/avatar-female.png")} style={styles.avatar} />
                <Text style={styles.username}>{username || "Guest User"}</Text>
            </View>

            <Text style={styles.sectionTitle}>Cart ({cartItems.reduce((sum, item) => sum + item.quantity, 0)})</Text>
            {cartItems.length === 0 ? (
                <Text style={styles.emptyText}>Cart masih kosong. Pilih kopi dari Home.</Text>
            ) : (
                <View style={styles.cartBox}>
                    {cartItems.map((item) => (
                        <View key={item.id} style={styles.cartRow}>
                            <Image source={item.image} style={styles.coffeeImage} />
                            <View style={styles.cartInfo}>
                                <Text style={styles.itemText}>{item.name}</Text>
                                <Text style={styles.price}>{item.price}</Text>
                                <View style={styles.quantityRow}>
                                    <Pressable style={styles.quantityButton} onPress={() => updateQuantity(item.id, -1)}><Text style={styles.quantityText}>-</Text></Pressable>
                                    <Text style={styles.quantity}>{item.quantity}</Text>
                                    <Pressable style={styles.quantityButton} onPress={() => updateQuantity(item.id, 1)}><Text style={styles.quantityText}>+</Text></Pressable>
                                </View>
                            </View>
                            <Pressable onPress={() => removeFromCart(item.id)}><Text style={styles.removeText}>Remove</Text></Pressable>
                        </View>
                    ))}
                    <Text style={styles.total}>Total: RM {total.toFixed(2)}</Text>
                    <Pressable style={styles.checkoutButton} onPress={handleCheckout}><Text style={styles.checkoutText}>Checkout / Buy</Text></Pressable>
                </View>
            )}

            <FlatList
                data={profileMenu}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                renderItem={({ item }) => (
                    <Pressable style={styles.card} onPress={() => handlePress(item)}>
                        <Text style={styles.itemText}>{item.title}</Text>
                        <FontAwesome name="caret-right" size={16} color="#685B4E" />
                    </Pressable>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F3E9DC",
        padding: 16, marginTop: 50
    },
    title: {
        fontSize: 22,
        fontWeight: "800",
        color: "#3B2A20",
        marginBottom: 12,
        textAlign: "center"
    },

    headerCard: {
        backgroundColor: "#FFF9F2",
        borderRadius: 16,
        borderWidth: 1,
        borderColor: "#E0D2C3",
        paddingVertical: 14,
        alignItems: "center",
        marginBottom: 12
    },
    avatar: {
        width: 70,
        height: 70,
        borderRadius: 35,
        marginBottom: 8,
        borderWidth: 2,
        borderColor: "#09C7B8"
    },
    username: {
        fontSize: 16,
        color: "#685B4E",
        fontWeight: "700"
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: "800",
        color: "#3B2A20",
        marginBottom: 8
    },
    emptyText: {
        color: "#6B5B4E",
        marginBottom: 10
    },
    cartBox: {
        backgroundColor: "#FFF9F2",
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#E0D2C3",
        padding: 10,
        marginBottom: 8
    },
    cartRow: {
        flexDirection: "row",
        alignItems: "center",
        paddingBottom: 9,
        marginBottom: 9,
        borderBottomWidth: 1,
        borderBottomColor: "#E0D2C3"
    },
    coffeeImage: {
        width: 55,
        height: 50,
        borderRadius: 7
    },
    cartInfo: {
        flex: 1,
        marginLeft: 9
    },
    itemText: {
        fontSize: 15,
        fontWeight: "700",
        color: "#3B2A20"
    },
    price: {
        color: "#6B5B4E",
        marginTop: 2
    },
    quantityRow: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 5
    },
    quantityButton: {
        width: 24,
        height: 24,
        borderRadius: 5,
        backgroundColor: "#3B2A20",
        alignItems: "center",
        justifyContent: "center"
    },
    quantityText: {
        color: "#FFF9F2",
        fontWeight: "800",
        fontSize: 17
    },
    quantity: {
        width: 26,
        textAlign: "center",
        fontWeight: "800",
        color: "#3B2A20"
    },
    removeText: {
        color: "#A13D32",
        fontSize: 11,
        fontWeight: "700"
    },
    total: {
        fontSize: 17,
        fontWeight: "800",
        color: "#3B2A20",
        marginVertical: 8
    },
    checkoutButton: {
        backgroundColor: "#6F4E37",
        padding: 12,
        borderRadius: 9,
        alignItems: "center"
    },
    checkoutText: {
        color: "#FFF",
        fontWeight: "800"
    },
    listContent: {
        paddingTop: 4
    },
    card: {
        backgroundColor: "#FFF9F2",
        borderRadius: 14,
        borderWidth: 1,
        borderColor: "#E0D2C3",
        paddingVertical: 14,
        paddingHorizontal: 16,
        marginBottom: 12,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    },
});
