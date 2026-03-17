import { MaterialCommunityIcons } from "@expo/vector-icons";
import React, { useMemo } from "react";
import { StyleSheet, Text, View } from "react-native";

interface Attendance {
  date: string;
  attendance: string;
  in_time?: string | null;
  out_time?: string | null;
}

interface AttendanceCode {
  code: string;
  colour_code: string;
}

interface Props {
  attendanceTimes: Attendance[];
  attendanceCodes: AttendanceCode[];
  selectedDate: string;
}

export default function AttendanceCard({
  attendanceTimes,
  attendanceCodes,
  selectedDate,
}: Props) {

  const selectedAttendance = useMemo(() => {
    return attendanceTimes.find(
      (item) => item.date === selectedDate
    );
  }, [attendanceTimes, selectedDate]);

  if (!selectedAttendance) {
    return (
      <View style={styles.container}>
        <Text style={styles.empty}>No attendance record found</Text>
      </View>
    );
  }

  const code = attendanceCodes.find(
    (c) => c.code === selectedAttendance.attendance
  );

  const color = code?.colour_code || "#E5E7EB";

  /**
   * ABSENT UI
   */
  if (selectedAttendance.attendance === "A") {
    return (
        <View style={styles.absentCard}>
      
        <View style={styles.absentIconBox}>
          <MaterialCommunityIcons
            name="calendar-remove"
            size={30}
            color="#EF4444"
          />
        </View>
  
        <Text style={styles.absentTitle}>Absent</Text>
  
      </View>
    );
  }

  /**
   * PRESENT UI
   */

  return (
    <View style={styles.grid}>

      {/* Check In Card */}

      <View style={styles.card}>
      <View style= {styles.iconNameBox}>
        <View style={styles.iconBox}>
          <Text style={styles.icon}>↩</Text>
        </View>

        <Text style={styles.title}>Check In</Text>
</View>
        <Text style={styles.time}>
          {selectedAttendance.in_time || "--"}
        </Text>

        <Text style={styles.subtitle}>On Time</Text>
      </View>

      {/* Check Out Card */}

      <View style={styles.card}>
        <View style= {styles.iconNameBox}>
        <View style={styles.iconBox}>
          <Text style={styles.icon}>↪</Text>
        </View>
        <Text style={styles.title}>Check Out</Text>
</View>

        <Text style={styles.time}>
          {selectedAttendance.out_time || "Pending"}
        </Text>

        <Text style={styles.subtitle}>
          {selectedAttendance.out_time ? "Go Home" : "Waiting"}
        </Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    padding: 20,
  },

  empty: {
    textAlign: "center",
    fontSize: 16,
    color: "#6B7280",
  },

  grid: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    marginTop: 10,
    backgroundColor: "#f3f4f6",
    padding: 10
  },

  card: {
    width: "48%",
    backgroundColor: "white",
    borderRadius: 20,
    padding: 16,
  },

  iconNameBox: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
  },

  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#E6F0FF",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },

  icon: {
    fontSize: 18,
    color: "#3B82F6",
  },

  title: {
    fontSize: 16,
    color: "#6B7280",
    marginBottom: 6,
    marginLeft: 10
  },

  time: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111",
  },

  subtitle: {
    marginTop: 4,
    fontSize: 13,
    color: "#6B7280",
  },

  absentBox: {
    marginHorizontal: 16,
    marginTop: 10,
    borderRadius: 20,
    padding: 30,
    alignItems: "center",
  },

  absentText: {
    fontSize: 22,
    fontWeight: "700",
    color: "#fff",
  },

  absentCard: {
    width: "96%",
    borderWidth: 1,
    borderColor: "#EF4444",
    backgroundColor: "#FFF",
    borderRadius: 20,
    padding: 30,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginTop: 10,
  },
  
  absentIconBox: {
    marginBottom: 10,
  },
  
  absentTitle: {
    fontSize: 16,
    color: "#EF4444",
  },

});