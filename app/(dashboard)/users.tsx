import React from "react";
import { StyleSheet } from "react-native";
import { ThemedView } from "@/components/themed-view";
import { ThemedText } from "@/components/themed-text";
import Spacer from "../../components/Spacer";

const user = () => {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.heading}>
        Add users
      </ThemedText>

      <Spacer />
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "flex-start",
    justifyContent: "flex-start",
    backgroundColor: "indigo",
    padding: 20,
  },
  heading: {
    marginBottom: 10,
  },
});

export default user;
