import React, { useState, useRef, useEffect } from "react";
import { View, Text, StyleSheet, FlatList, TextInput, Pressable, Animated, Alert, ScrollView } from "react-native";
import { useRouter } from "expo-router";

type Student = {
  id: string;
  name: string;
  present: boolean;
};

type Class = {
  id: string;
  name: string;
  students: Student[];
};

const initialClasses: Class[] = [
  { id: "1", name: "Class 1", students: [] },
  { id: "2", name: "Class 2", students: [] },
];

export default function TeacherDashboard() {
  const router = useRouter();
  const [classes, setClasses] = useState(initialClasses);
  const [newStudentName, setNewStudentName] = useState("");
  const [selectedClassId, setSelectedClassId] = useState(classes[0].id);

  const slideAnim = useRef(new Animated.Value(-200)).current;

  useEffect(() => {
    Animated.timing(slideAnim, { toValue: 0, duration: 500, useNativeDriver: true }).start();
  }, []);

  const handleAddStudent = () => {
    if (!newStudentName) return Alert.alert("Error", "Enter student name!");
    setClasses((prev) =>
      prev.map((cls) =>
        cls.id === selectedClassId
          ? {
              ...cls,
              students: [...cls.students, { id: Date.now().toString(), name: newStudentName, present: false }],
            }
          : cls
      )
    );
    setNewStudentName("");
  };

  const toggleAttendance = (classId: string, studentId: string) => {
    setClasses((prev) =>
      prev.map((cls) =>
        cls.id === classId
          ? {
              ...cls,
              students: cls.students.map((s) =>
                s.id === studentId ? { ...s, present: !s.present } : s
              ),
            }
          : cls
      )
    );
  };

  const renderStudent = ({ item, classId }: { item: Student; classId: string }) => {
    return (
      <Animated.View style={[styles.studentCard, { transform: [{ translateY: slideAnim }] }]}>
        <Text style={styles.studentName}>{item.name}</Text>
        <Pressable
          style={[styles.attendanceBtn, { backgroundColor: item.present ? "green" : "red" }]}
          onPress={() => toggleAttendance(classId, item.id)}
        >
          <Text style={{ color: "white" }}>{item.present ? "Present" : "Absent"}</Text>
        </Pressable>
      </Animated.View>
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Teacher Dashboard</Text>

      {/* Add Student Section */}
      <View style={styles.addStudentContainer}>
        <TextInput
          placeholder="Student Name"
          value={newStudentName}
          onChangeText={setNewStudentName}
          style={styles.input}
        />
        <Pressable style={styles.addBtn} onPress={handleAddStudent}>
          <Text style={{ color: "white" }}>Add Student</Text>
        </Pressable>
      </View>

      {/* Class & Students */}
      {classes.map((cls) => (
        <View key={cls.id} style={styles.classContainer}>
          <Text style={styles.classTitle}>{cls.name}</Text>
          {cls.students.length === 0 && <Text>No students yet</Text>}
          <FlatList
            data={cls.students}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => renderStudent({ item, classId: cls.id })}
          />
        </View>
      ))}

      <Pressable style={[styles.addBtn, { marginTop: 20 }]} onPress={() => router.push("/mainPage")}>
        <Text style={{ color: "white" }}>Back to Dashboard</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#24785c" },
  header: { fontSize: 28, fontWeight: "bold", color: "white", marginBottom: 20, textAlign: "center" },
  addStudentContainer: { flexDirection: "row", marginBottom: 20, alignItems: "center" },
  input: { flex: 1, backgroundColor: "white", padding: 10, borderRadius: 5, marginRight: 10 },
  addBtn: { padding: 10, backgroundColor: "#facc15", borderRadius: 8 },
  classContainer: { marginBottom: 20, padding: 10, backgroundColor: "#e6f7f2", borderRadius: 10 },
  classTitle: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  studentCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 12,
    backgroundColor: "#fff",
    borderRadius: 8,
    marginBottom: 8,
  },
  studentName: { fontSize: 16 },
  attendanceBtn: { padding: 8, borderRadius: 5 },
});
