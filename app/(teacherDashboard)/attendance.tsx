import React, { useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Animated,
  Pressable,
  ScrollView,
  Image,
} from "react-native";
import { useRouter } from "expo-router";

const classes = [
  { id: "1", name: "Class 1", present: 20, absent: 5 },
  { id: "2", name: "Class 2", present: 18, absent: 7 },
  { id: "3", name: "Class 3", present: 22, absent: 3 },
];

const students = [
  { id: "s1", name: "Saeed", present: true },
  { id: "s2", name: "Aisha", present: false },
  { id: "s3", name: "John", present: true },
];

export default function AttendancePage() {
  const router = useRouter();
  const animValues = useRef(classes.map(() => new Animated.Value(-200))).current;

  useEffect(() => {
    Animated.stagger(
      200,
      animValues.map((anim) =>
        Animated.spring(anim, { toValue: 0, useNativeDriver: true })
      )
    ).start();
  }, []);

  const renderStudent = (student: any) => (
    <View style={styles.studentCard}>
      <Image
        source={require("@/assets/images/favicon.png")}
        style={styles.avatar}
      />
      <Text style={styles.studentName}>{student.name}</Text>
      <View
        style={[
          styles.statusDot,
          { backgroundColor: student.present ? "#4ade80" : "#f87171" },
        ]}
      />
    </View>
  );

  const renderClassCard = ({ item, index }: any) => (
    <Animated.View
      style={[styles.card, { transform: [{ translateY: animValues[index] }] }]}
    >
      <Text style={styles.className}>{item.name}</Text>
      <View style={styles.attendanceSummary}>
        <Text style={styles.presentText}>Present: {item.present}</Text>
        <Text style={styles.absentText}>Absent: {item.absent}</Text>
      </View>
      <View style={styles.studentList}>
        {students.map((s) => renderStudent(s))}
      </View>
    </Animated.View>
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Attendance Dashboard</Text>

      <View style={styles.summaryContainer}>
        <Text style={styles.summaryTitle}>Daily Summary</Text>
        <Text>Total Students: 75</Text>
        <Text>Present: 60</Text>
        <Text>Absent: 15</Text>
      </View>

      <FlatList
        data={classes}
        renderItem={renderClassCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 120 }}
      />

      <Pressable
        style={[styles.fab, { bottom: 80, backgroundColor: "#facc15" }]}
        onPress={() => alert("Export CSV...")}
      >
        <Text style={styles.fabText}>Export CSV</Text>
      </Pressable>

      <Pressable
        style={[styles.fab, { bottom: 20, backgroundColor: "#6a0dad" }]}
        onPress={() => router.push("/addStudents")}
      >
        <Text style={styles.fabText}>Add Student</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f3f4f6" },
  header: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1f2937",
    marginBottom: 20,
    textAlign: "center",
  },
  summaryContainer: {
    backgroundColor: "#ffffff",
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  summaryTitle: { fontSize: 20, fontWeight: "bold", marginBottom: 8 },
  card: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  className: { fontSize: 20, fontWeight: "bold", marginBottom: 8 },
  attendanceSummary: { flexDirection: "row", justifyContent: "space-between" },
  presentText: { color: "#4ade80", fontWeight: "bold" },
  absentText: { color: "#f87171", fontWeight: "bold" },
  studentList: { marginTop: 12 },
  studentCard: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 6,
    backgroundColor: "#f9fafb",
    padding: 8,
    borderRadius: 8,
  },
  studentName: { flex: 1, marginLeft: 12 },
  avatar: { width: 40, height: 40, borderRadius: 20 },
  statusDot: { width: 16, height: 16, borderRadius: 8 },
  fab: {
    position: "absolute",
    right: 20,
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 50,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 5,
  },
  fabText: { color: "white", fontWeight: "bold", fontSize: 16 },
});
