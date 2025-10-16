import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import SplashScreen from "./Components/Splash";
import HomeScreen from "./index";
import DashboardScreen from "./Components/Dashboard";
import PasswordScreen from "./Components/Main/Password";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

const Stack = createNativeStackNavigator();

export default function App() {
 return (
 <SafeAreaProvider>
 <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
 <NavigationContainer>
 <Stack.Navigator
 initialRouteName="Splash"
 screenOptions={{ headerShown: false }}
//  screenOptions={{ headerShown: false }}
 >
 <Stack.Screen name="Splash" component={SplashScreen} />
 <Stack.Screen name="Home" component={HomeScreen} />
 <Stack.Screen name="Dashboard" component={DashboardScreen} />
 <Stack.Screen name="Password" component={PasswordScreen} />
 </Stack.Navigator>
 </NavigationContainer>
 </SafeAreaView>
 </SafeAreaProvider>
 );
}
