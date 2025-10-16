import React, { useEffect } from "react";
import { View, Image, StyleSheet } from "react-native";

export default function SplashScreen({ navigation }) {
 useEffect(() => {
 const timer = setTimeout(() => {
 navigation.replace("Home");
 }, 3000);

 return () => clearTimeout(timer);
 }, [navigation]);

 return (
 <View style={styles.splashContainer}>
 <Image
 source={require('../assets/logo.png')}
 resizeMode="contain"
 />
 </View>
 );
}

const styles = StyleSheet.create({
 splashContainer: {
 flex: 1,
 backgroundColor: "#fff",
 alignItems: "center",
 justifyContent: "center",
 }
})