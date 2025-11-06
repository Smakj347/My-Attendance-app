import React, { useRef, useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  Image,
  Pressable,
  View,
  Animated,
  Alert,
  ScrollView,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { ThemedView } from "@/components/themed-view";

export default function LoginPage() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const [role, setRole] = useState(""); // Teacher or Student

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1200,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleLogin = () => {
    if (!role) {
      Alert.alert("Error", "Please select your role!");
      return;
    }
    Alert.alert("Login Success", `Welcome, ${role}!`);
    router.push("/mainPage");
  };

  const handlePressIn = () => {
    Animated.spring(scaleAnim, { toValue: 0.95, useNativeDriver: true }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true }).start();
  };

  return (
  <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
    <LinearGradient colors={["#24785c", "#1a5c3f"]} style={styles.container}>
      
           <View style={styles.innerBox}>

        <Animated.View style={[styles.inner, { opacity: fadeAnim }]}>
          <Image
            source={require("@/assets/images/favicon.png")}
            style={styles.logo}
          />
          <Text style={styles.title}>Attendance App Login</Text>
          <Text style={styles.subtitle}>Select your role and enter credentials</Text>

          <TextInput style={styles.input} placeholder="Email" keyboardType="email-address" />
          <TextInput style={styles.input} placeholder="Password" secureTextEntry />

          <Text style={styles.label}>Role</Text>
          <View style={styles.pickerContainer}>
            <Picker selectedValue={role} onValueChange={(item) => setRole(item)}>
              <Picker.Item label="Select Role" value="" />
              <Picker.Item label="Teacher" value="Teacher" />
              <Picker.Item label="Student" value="Student" />
            </Picker>
          </View>

          <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
            <Pressable
              style={styles.button}
              onPress={handleLogin}
              onPressIn={handlePressIn}
              onPressOut={handlePressOut}
            >
              <Text style={styles.buttonText}>Login</Text>
            </Pressable>
          </Animated.View>

          <Text style={styles.forgotText}>Forgot password?</Text>
          <Pressable onPress={() => router.push("/")}>
            <Text style={styles.link}>Sign Up Instead</Text>
          </Pressable>
        </Animated.View>
             </View>

    </LinearGradient>
      </ScrollView>

  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  inner: { 
    flex: 1,
     justifyContent: "center",
     alignItems: "center", 
     padding: 20 },
  logo: { 
    width: 100, 
    height: 100, 
    marginBottom: 20 },
  title: { 
    color: "white",
    fontSize: 28, 
    fontWeight: "bold",
    marginBottom: 10, 
    textAlign: "center" },
   subtitle: {
     color: "white", 
     fontSize: 16, 
     marginBottom: 20, 
     textAlign: "center" },
  label: { 
     color:  "white", 
     marginBottom: 5,
     marginTop: 10 },
  input: { 
    backgroundColor: "white", 
    padding: 12, 
    borderRadius: 8, 
    width: "80%", 
    marginVertical: 8 },
  pickerContainer: { 
    backgroundColor: "white",
    borderRadius: 8, 
    width: "80%",
     marginVertical: 8 },
  button: { 
    backgroundColor: "#6a0dad", 
    borderRadius: 8, 
    paddingVertical: 14, 
    paddingHorizontal: 40, 
    marginTop: 20, alignItems: "center" },

  buttonText: { 
    color: "white", 
    fontSize: 18,
   fontWeight: "bold" },

  forgotText: { 
    marginTop: 15, 
     fontStyle: "italic", 
     color: "white" },

  link: { 
    marginTop: 10,
     color: "#facc15",
      fontSize: 16 },

  innerBox:{
    flex:1, 
    backgroundColor:'purple', 
    paddingTop:50, 
    paddingBottom:50,
    marginBottom:'10%',
    marginTop:'8%',
    marginLeft:'35%',
    marginRight:'40%', 
    borderRadius:25 
  }
});
