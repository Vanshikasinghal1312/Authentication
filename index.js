import React, { useState } from "react";
import { View, Text, TouchableOpacity, Image, StyleSheet } from "react-native";
import Login from "./Components/Login";
import Signup from "./Components/Signup";


export default function HomeScreen() {
 const [activeTab, setActiveTab] = useState("login");

 return (
 <View style={{ flex: 1 }}>
 {/* Top View */}
 <View
 style={{
 backgroundColor: "lightgrey",
 height: "26%",
 borderBottomLeftRadius: 16,
 borderBottomRightRadius: 16,
 }}
 >
 <View style={{ justifyContent: "center", alignItems: "center" }}>
 <Image
 source={require("./assets/logo.png")}
 style={{ marginTop: 40, marginBottom: 20 }}
 resizeMode="contain"
 />
 </View>

 {/* Tabs */}
 <View style={styles.tabContainer}>
 <View style={{ flex: 1 }}>
 <TouchableOpacity onPress={() => setActiveTab("login")}>
 <Text
 style={[
 styles.tabText,
 activeTab === "login" && styles.activeTabText,
 ]}
 >
 Login
 </Text>
 </TouchableOpacity>
 </View>

 <View style={{ flex: 1 }}>
 <TouchableOpacity onPress={() => setActiveTab("signup")}>
 <Text
 style={[
 styles.tabText,
 activeTab === "signup" && styles.activeTabText,
 ]}
 >
 Sign-up
 </Text>
 </TouchableOpacity>
 </View>
 </View>
 </View>

 {activeTab == "login" ? <Login /> : <Signup />}
 </View>
 );
}

const styles = StyleSheet.create({
 logo: {
 width: "100%",
 marginTop: 40,
 marginBottom: 20,
 },
 tabContainer: {
 flexDirection: "row",
 marginHorizontal: 40,
 justifyContent: "center",
 },
 tabText: {
 fontSize: 16,
 color: "#000",
 fontWeight: "700",
 textAlign: "center",
 paddingBottom: 8,
 },
 activeTabText: {
 borderBottomWidth: 3,
 borderColor: "#4A90E2",
 },
});
