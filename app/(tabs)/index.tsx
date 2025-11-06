import React, { useState } from "react";

import {
  Alert,
  Button,
  Image,
  StyleSheet,
  Text,
  TextInput,
  View,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { Link } from "expo-router";
import { ThemedView } from "@/components/themed-view";
import { Picker } from "@react-native-picker/picker";
import { LinearGradient } from "expo-linear-gradient";
import Checkbox from "expo-checkbox";

export default function HomeScreen() {
  const [gender, setGender] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [agree, setAgree] = useState(false);

  const handleSubmit = () => {
    if (!email || !username || !password || !confirm || !gender) {
      Alert.alert("Error", "Please fill in all fields.");
      return;
    }
    if (password !== confirm) {
      Alert.alert("Error", "Passwords do not match.");
      return;
    }
    if (!agree) {
      Alert.alert("Error", "You must agree to the terms and conditions.");
      return;
    }
    Alert.alert("✅ Success", "Account created successfully!");
  };

  return (
    <LinearGradient
      colors={["#1E8449", "#145A32"]}
      style={{ flex: 1 }}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <ThemedView style={styles.container}>
          {/* Logo & Header */}
          <Image
            style={styles.logo}
            source={require("@/assets/images/favicon.png")}
          />
          <Text style={styles.header}>Create Your Account</Text>

          {/* Email */}
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />

          {/* Username */}
          <Text style={styles.label}>Username</Text>
          <TextInput
            style={styles.input}
            placeholder="Choose a username"
            value={username}
            onChangeText={setUsername}
          />

          {/* Password */}
          <Text style={styles.label}>Password</Text>
          <View style={styles.passwordContainer}>
            <TextInput
              style={[styles.input, styles.passwordInput]}
              placeholder="Enter password"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
            />
            <TouchableOpacity
              style={styles.showButton}
              onPress={() => setShowPassword(!showPassword)}
            >
              <Text style={styles.toggleText}>
                {showPassword ? "Hide" : "Show"}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Confirm Password */}
          <Text style={styles.label}>Confirm Password</Text>
          <TextInput
            style={styles.input}
            placeholder="Confirm password"
            secureTextEntry
            value={confirm}
            onChangeText={setConfirm}
          />

          {/* Phone Number */}
          <Text style={styles.label}>Phone Number</Text>
          <TextInput
            style={styles.input}
            placeholder="Phone number"
            keyboardType="phone-pad"
          />

          {/* Gender */}
          <Text style={styles.label}>Gender</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={gender}
              onValueChange={(itemValue) => setGender(itemValue)}
            >
              <Picker.Item label="Select Gender" value="" />
              <Picker.Item label="Male" value="male" />
              <Picker.Item label="Female" value="female" />
            </Picker>
          </View>

          {/* Terms & Conditions */}
          <View style={styles.checkboxContainer}>
            <Checkbox value={agree} onValueChange={setAgree} color={agree ? "#facc15" : undefined} />
            <Text style={styles.checkboxLabel}>
              I agree to the Terms & Conditions
            </Text>
          </View>

          {/* Submit Button */}
          <View style={{ marginTop: 20, width: "70%", alignSelf: "center" }}>
            <Button title="Sign Up" onPress={handleSubmit} />
          </View>

          {/* Links */}
          <Text style={styles.footerText}>Forgot password?...</Text>
          <Link href="/loginPage" style={styles.footerText}>
            Have an account? Login
          </Link>
          <Link href="/welcomePage" style={styles.footerText}>
            Back to Welcome
          </Link>
          <Link href='/attendance' style={styles.footerText}>
            Go to Attendance
          </Link>
          <Link href='/icons' style={styles.footerText}>Go to Icons</Link>
        </ThemedView>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  logo: {
    width: 90,
    height: 90,
    alignSelf: "center",
    marginBottom: 10,
  },
  header: {
    fontSize: 24,
    color: "white",
    textAlign: "center",
    fontWeight: "bold",
    marginBottom: 20,
  },
  label: {
    color: "white",
    marginBottom: 5,
    alignSelf: "center",
    width: "80%",
  },
  input: {
    backgroundColor: "white",
    padding: 10,
    borderRadius: 8,
    width: "80%",
    alignSelf: "center",
    marginBottom: 10,
  },
  pickerContainer: {
    backgroundColor: "white",
    borderRadius: 8,
    width: "80%",
    alignSelf: "center",
    marginBottom: 10,
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "80%",
    alignSelf: "center",
    position: "relative",
  },
  toggleText: {
    color: "#facc15",
    fontWeight: "bold",
  },
  passwordInput: {
    flex: 1,
    paddingRight: 60,
    marginBottom: 10,
  },
  showButton: {
    position: "absolute",
    right: 16,
    top: 12,
    padding: 4,
  },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "center",
    marginTop: 10,
  },
  checkboxLabel: {
    color: "white",
    marginLeft: 8,
  },
  footerText: {
    color: "white",
    textAlign: "center",
    marginTop: 15,
    fontStyle: "italic",
  },
});
