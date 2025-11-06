import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { ThemedText } from "@/components/themed-text";
import { useRouter } from "expo-router";

const MainPage = () => {
  const name = "Saeed";
  const router = useRouter();

  return (
    <LinearGradient colors={["#1a5c3f", "#24785c", "#1a5c3f"]} style={{ flex: 1 }}>
      <SafeAreaView style={styles.safeContainer}>
        <View style={styles.inner}>
          <Text style={styles.title}>Main Page</Text>

          <ThemedText style={styles.subtitle}>
            Get ready for your tasks, {name}!
          </ThemedText>

          <Pressable
            style={({ pressed }) => [
              styles.link,
              pressed && styles.pressed,
            ]}
            onPress={() => router.push("/loginPage")}
          >
            <Text style={styles.linkText}>Go to Login Page</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default MainPage;

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  inner: {
    width: "85%",
    backgroundColor: "white",
    padding: 25,
    borderRadius: 15,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#24785c",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: "#333",
    marginBottom: 25,
    textAlign: "center",
  },
  link: {
    backgroundColor: "#24785c",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
  },
  pressed: {
    opacity: 0.7,
  },
  linkText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
