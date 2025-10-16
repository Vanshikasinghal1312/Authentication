// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// import { getAuth } from "firebase/auth";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';

// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// // For Firebase JS SDK v7.20.0 and later, measurementId is optional
// const firebaseConfig = {
//  apiKey: "AIzaSyCBAFx8vi8I0oWQOyTJgneVT6Bcr2UAMoY",
//  authDomain: "authentication-d216d.firebaseapp.com",
//  projectId: "authentication-d216d",
//  storageBucket: "authentication-d216d.firebasestorage.app",
//  messagingSenderId: "439625761017",
//  appId: "1:439625761017:web:2e9ea7d13707355e6a2228",
//  measurementId: "G-PEK05D86FS"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
// export const auth = getAuth(app);


// firebase.js
import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCBAFx8vi8I0oWQOyTJgneVT6Bcr2UAMoY",
  authDomain: "authentication-d216d.firebaseapp.com",
  projectId: "authentication-d216d",
  storageBucket: "authentication-d216d.appspot.com",
  messagingSenderId: "439625761017",
  appId: "1:439625761017:web:2e9ea7d13707355e6a2228",
};

// Initialize Firebase app
const app = initializeApp(firebaseConfig);

// Initialize Auth for React Native with AsyncStorage persistence
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export { auth };
