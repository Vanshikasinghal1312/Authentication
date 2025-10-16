import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import React, { useState } from "react";
import Ionicons from "react-native-vector-icons/Ionicons"; // ✅ Import vector icon

const PasswordScreen = () => {
  const [password, setPassword] = useState("");
  const [rePassword, setRePassword] = useState("");

  return (
    <View>
      <View style={{ marginHorizontal: 20, marginTop: 50 }}>
        <Text style={styles.label}>New Password</Text>
        <View style={styles.passwordContainer}>
          <TextInput
            value={password}
            style={{ flex: 1, borderWidth: 0 }}
            placeholder="Enter your password"
            secureTextEntry
            onChangeText={(text) => setPassword(text)}
          />
          {/* ✅ Vector Eye Icon */}
          <Ionicons name="eye" size={20} color="grey" />
        </View>

        <Text style={styles.label}>Re-Enter Password</Text>
        <View style={styles.passwordContainer}>
          <TextInput
            value={rePassword}
            style={{ flex: 1, borderWidth: 0 }}
            placeholder="Enter your password"
            secureTextEntry
            onChangeText={(text) => setRePassword(text)}
          />
          {/* ✅ Vector Eye Icon */}
          <Ionicons name="eye" size={20} color="grey" />
        </View>

        {/* Sign up Button */}
        <TouchableOpacity style={styles.loginButton}>
          <Text style={styles.loginText}>Set Password</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default PasswordScreen;

const styles = StyleSheet.create({
  label: {
    alignSelf: "flex-start",
    fontSize: 14,
    color: "grey",
    fontWeight: "700",
    marginBottom: 6,
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 2,
    borderColor: "grey",
    paddingRight: 6,
    width: "100%",
    marginBottom: 30,
  },
  loginButton: {
    backgroundColor: "#4BD37B",
    borderRadius: 25,
    paddingVertical: 12,
    paddingHorizontal: 50,
    alignItems: "center",
    marginBottom: 20,
  },
  loginText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});
