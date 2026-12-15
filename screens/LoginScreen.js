import React, { useState } from "react";
import { View, Text, TextInput, Pressable, StyleSheet, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [secureText, setSecureText] = useState(true);

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert("Makluman", "Sila isi Email dan Password.");
      return;
    }

    navigation.replace("Main", {
      username: email,
    });
  };

  return (
    <View style={styles.container}>
      {/* Header Tajuk & Sub-tajuk */}
      <Text style={styles.title}>LOGIN</Text>
      <Text style={styles.subtitle}>Welcome back to Coffee App</Text>

      {/* Input Email */}
      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        placeholder="contoh. user@email.com"
        placeholderTextColor="#B0A193"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
      />

      {/* Input Password dengan Ikon Mata */}
      <Text style={styles.label}>Password</Text>
      <View style={styles.passwordContainer}>
        <TextInput
          style={styles.passwordInput}
          placeholder="Masukkan password"
          placeholderTextColor="#B0A193"
          secureTextEntry={secureText}
          value={password}
          onChangeText={setPassword}
        />
        <Pressable onPress={() => setSecureText(!secureText)}>
          <Ionicons 
            name={secureText ? "eye-off-outline" : "eye-outline"} 
            size={20} 
            color="#6B5B4E" 
          />
        </Pressable>
      </View>

      {/* Butang Login */}
      <Pressable style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </Pressable>

      {/* Pautan Forgot Password */}
      <Pressable onPress={() => Alert.alert("Info", "Demo: Forgot Password")}>
        <Text style={styles.linkText}>Forgot Password?</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#F3E9DC",
  },
  title: {
    fontSize: 24,
    fontWeight: "900",
    color: "#3B2A20",
    textAlign: "center",
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 13,
    color: "#8A7A6D",
    textAlign: "center",
    marginBottom: 30,
    marginTop: 4,
  },
  label: {
    fontSize: 12,
    fontWeight: "700",
    color: "#3B2A20",
    marginBottom: 6,
  },
  input: {
    backgroundColor: "#FFF9F2",
    padding: 12,
    borderRadius: 10,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E0D2C3",
    color: "#3B2A20",
    fontSize: 14,
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF9F2",
    borderRadius: 10,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#E0D2C3",
    paddingHorizontal: 12,
  },
  passwordInput: {
    flex: 1,
    paddingVertical: 12,
    color: "#3B2A20",
    fontSize: 14,
  },
  button: {
    backgroundColor: "#6F4E37",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 14,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 15,
  },
  linkText: {
    marginTop: 4,
    textAlign: "center",
    color: "#6F4E37",
    fontWeight: "700",
    fontSize: 13,
  },
});