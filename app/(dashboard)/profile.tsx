import React, { useState } from "react";
import { Alert, Button, Image, StyleSheet, Text, TextInput, View, ScrollView } from "react-native";
import { Link } from "expo-router";
import { ThemedView } from "@/components/themed-view";
import Spacer from "../../components/Spacer";
import { Picker } from "@react-native-picker/picker";

export default function HomeScreen() {
  const [gender, setGender] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = () => {
    if (!email || !username || !password || !gender) {
      Alert.alert("Please fill in all fields.");
      return;
    }
    Alert.alert("Account created successfully!");
  };

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
      <ThemedView style={styles.container}>
        <View style={{ height: 200, width: "100%" }}>
          <Image style={styles.logo} source={require("@/assets/images/favicon.png")} />
          <Text style={styles.header}>Create Your Account</Text>
        </View>

        <Spacer />
        {/* Email */}
        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your email"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />

        {/* Username */}
        <Text style={styles.label}>Username</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter username"
          value={username}
          onChangeText={setUsername}
        />

        {/* Password */}
        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        {/* Gender */}
        <Text style={styles.label}>Gender</Text>
        <View style={styles.pickerContainer}>
          <Picker selectedValue={gender} onValueChange={(itemValue) => setGender(itemValue)}>
            <Picker.Item label="Select Gender" value="" />
            <Picker.Item label="Male" value="male" />
            <Picker.Item label="Female" value="female" />
          </Picker>
        </View>

        <Spacer />
        <Link href="/loginPage" style={{ width: 120, alignSelf: "center" }}>
          <Button title="Sign Up" onPress={handleSubmit} />
        </Link>

        <Text style={styles.footerText}>Forgot password?...</Text>
        <Link href="/loginPage" style={styles.footerText}>
          Already have an account? Login
        </Link>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#24785cff",
    padding: 20,
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 20,
    alignSelf: "center",
  },
  header: {
    fontSize: 26,
    color: "white",
    textAlign: "center",
    fontWeight: "bold",
  },
  label: {
    color: "white",
    marginBottom: 5,
    alignSelf: "baseline",
    marginLeft: "30%",
  },
  input: {
    backgroundColor: "white",
    padding: 10,
    borderRadius: 5,
    width: "60%",
    marginBottom: 10,
    alignSelf: "center",
  },
  pickerContainer: {
    backgroundColor: "white",
    borderRadius: 5,
    width: "60%",
    marginBottom: 10,
    alignSelf: "center",
  },
  footerText: {
    marginTop: 15,
    fontStyle: "italic",
    color: "white",
    alignSelf: "center",
  },
});
