import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import React, { useEffect, useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "./FirebaseConfig";
import * as WebBrowser from "expo-web-browser";
import * as Google from "expo-auth-session/providers/google";
import * as Facebook from "expo-auth-session/providers/facebook";
import PasswordScreen from "../Components/Main/Password";
import { Ionicons } from "@expo/vector-icons";
 import { FacebookAuthProvider, signInWithCredential } from "firebase/auth";

WebBrowser.maybeCompleteAuthSession();

export default function Login() {
  const navigation = useNavigation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isForgetPassword, setIsForgetPassword] = useState(false);
  const [showPassword, setShowPassword] = useState(false); 

 

const handleFacebookSignIn = async (token) => {
  try {
    const credential = FacebookAuthProvider.credential(token);
    await signInWithCredential(auth, credential);
    navigation.replace("Dashboard");
  } catch (error) {
    console.error("Facebook sign-in error:", error);
    alert("Failed to sign in with Facebook");
  }
};

  const [request, response, promptAsync] = Google.useAuthRequest({
    expoClientId:
      "439625761017-q5gfolc67jgkfnoid8238pekncki80cm.apps.googleusercontent.com",
    androidClientId:
      "1079894344889-dqiuavcamo3ka6g0rs4j1ivcj9el5a86.apps.googleusercontent.com",
  });

  const [fbRequest, fbResponse, fbPromptAsync] = Facebook.useAuthRequest({
  clientId: "YOUR_FACEBOOK_APP_ID", // 👈 replace this with your real Facebook App ID
});

useEffect(() => {
  if (fbResponse?.type === "success") {
    const { access_token } = fbResponse.params;
    console.log("Facebook access token:", access_token);
    // TODO: Sign in with Firebase using this token
    handleFacebookSignIn(access_token);
  }
}, [fbResponse]);

  useEffect(() => {
    if (response?.type === "success") {
      console.log("Google response:", response);
      navigation.replace("Dashboard");
      
    }
  }, [response]);

  const loginHandle = async () => {
    if (!email || !password) {
      alert("Please provide email and password!");
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigation.replace("Dashboard");
    } catch (e) {
      alert(e.message);
    }
  };

  const handleForgetPassword = () => {
    navigation.navigate("Password");
  };

  return (
    <>
      {!isForgetPassword ? (
        <View style={{ marginHorizontal: 20, marginTop: 50 }}>
          <Text style={styles.label}>Email address</Text>
          <TextInput
            value={email}
            style={styles.input}
            placeholder="Enter your email"
            keyboardType="email-address"
            onChangeText={(text) => setEmail(text)}
          />

          {/* Password Input */}
          <Text style={styles.label}>Password</Text>
          <View style={styles.passwordContainer}>
            <TextInput
              value={password}
              style={{ flex: 1, borderWidth: 0 }}
              placeholder="Enter your password"
              secureTextEntry={!showPassword} // 👈 hide/show based on state
              onChangeText={(text) => setPassword(text)}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
  <Ionicons
    name={showPassword ? "eye-off-outline" : "eye-outline"}
    size={22}
    color="#aaa"
  />
</TouchableOpacity>

          </View>

          {/* Forgot Password */}
          <TouchableOpacity
            style={{ alignSelf: "flex-start" }}
            onPress={() => handleForgetPassword()}
          >
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>

          {/* Login Button */}
          <TouchableOpacity
            style={styles.loginButton}
            onPress={() => loginHandle()}
          >
            <Text style={styles.loginText}>Login</Text>
          </TouchableOpacity>

          {/* Or Section */}
          <Text style={styles.orText}>or use one of your social profiles</Text>

          {/* Social Buttons */}
          <TouchableOpacity
            style={styles.socialButton}
            onPress={() => promptAsync()}
          >
            <Text style={styles.socialText}>🔴 Sign in with Google</Text>
          </TouchableOpacity>
          <TouchableOpacity
  style={styles.socialButton}
  onPress={() => fbPromptAsync()}
>
  <Text style={styles.socialText}>🔵 Sign in with Facebook</Text>
</TouchableOpacity>

        </View>
      ) : (
        <PasswordScreen />
      )}
    </>
  );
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
    marginBottom: 10,
  },
  eyeIcon: {
    fontSize: 16,
    color: "#aaa",
    marginLeft: 8,
  },
  forgotText: {
    color: "#4A90E2",
    fontSize: 13,
    marginBottom: 20,
  },
  loginButton: {
    backgroundColor: "#4BD37B",
    borderRadius: 25,
    paddingVertical: 12,
    paddingHorizontal: 125,
    alignItems: "center",
    marginBottom: 20,
    alignSelf:'center'
  },
  loginText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
  orText: {
    color: "grey",
    alignSelf: "center",
    fontSize: 13,
    fontWeight: "800",
    marginBottom: 16,
  },
  socialButton: {
    borderWidth: 1,
    borderColor: "#000",
    borderRadius: 25,
    paddingVertical: 10,
    paddingHorizontal: 20,
    width: "100%",
    alignItems: "center",
    marginBottom: 10,
    backgroundColor: "#fff",
  },
  socialText: {
    fontSize: 14,
    color: "#333",
  },
});
