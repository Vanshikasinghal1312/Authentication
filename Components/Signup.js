import {
 View,
 Text,
 TextInput,
 TouchableOpacity,
 Image,
 StyleSheet,
 ScrollView,
} from "react-native";
import React, {useState} from 'react'
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from './FirebaseConfig';
import { useNavigation } from "@react-navigation/native";

export default function Signup() {
 const navigation = useNavigation();
 const [email, setEmail] = useState('');
 const [password, setPassword] = useState('');

 const handleSignup = async () => {
 try {
 await createUserWithEmailAndPassword(auth, email, password);
 navigation.replace('Dashboard');
 } catch (e) {
 alert(e.message);
 }
 };
 return (
 <>
 <ScrollView>
 <View style={{ marginHorizontal: 20, marginTop: 50 }}>

 {/* Name Input */}
 <Text style={styles.label}>Name</Text>
 <TextInput
 style={styles.input}
 placeholder="Enter your name"
 />

 {/* Email Input */}
 <Text style={styles.label}>Email address</Text>
 <TextInput
 value={email}
 style={styles.input}
 placeholder="Enter your email"
 keyboardType="email-address"
 onChangeText={t => setEmail(t)}
 />

 <Text style={styles.label}>Password</Text>
 <TextInput
 value={password}
 style={styles.input}
 placeholder="Enter your Password"
 secureTextEntry
 onChangeText={t => setPassword(t)}
 />

 {/* Mobile Input */}
 <Text style={styles.label}>Mobile Number</Text>
 <TextInput
 style={styles.input}
 placeholder="Enter your mobile"
 keyboardType="numeric"
 />
 
 
 {/* Upload Id Input */}
 <Text style={styles.label}>Upload ID</Text>
 <View style={styles.passwordContainer}>
 <TextInput
 style={{ flex: 1, borderWidth: 0 }}
 placeholder="Upload Id"
 />
 <Text style={styles.eyeIcon}>📷</Text>
 </View>

 {/* Upload Photo Input */}
 <Text style={styles.label}>Upload Photo</Text>
 <View style={styles.passwordContainer}>
 <TextInput
 style={{ flex: 1, borderWidth: 0 }}
 placeholder="Upload Photo"
 />
 <Text style={styles.eyeIcon}>📷</Text>
 </View>
 
 {/* Sign up Button */}
 <TouchableOpacity style={styles.loginButton} onPress={() => handleSignup()}>
 <Text style={styles.loginText}>Sign Up</Text>
 </TouchableOpacity>
 </View>
 </ScrollView>
 </>
 )
}

const styles = StyleSheet.create({
 label: {
 alignSelf: "flex-start",
 fontSize: 14,
 color: "grey",
 fontWeight: "700",
 marginBottom: 6,
 },
 input: {
 borderRadius: 0,
 borderBottomWidth: 2,
 borderColor: "grey",
 padding: 6,
 marginBottom: 34,
 },
 passwordContainer: {
 flexDirection: "row",
 alignItems: "center",
 borderBottomWidth: 2,
 borderColor: "grey",
 borderRadius: 0,
 paddingRight: 6,
 paddingLeft: 0,
 width: "100%",
 marginBottom: 30,
 },
 eyeIcon: {
 fontSize: 16,
 color: "#aaa",
 marginLeft: 8,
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
 }
});