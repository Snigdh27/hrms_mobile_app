import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

interface AttendanceTime {
  date: string;
  attendance: string;
}

interface Holiday {
  start: string;
}

interface AttendanceCode {
  code: string;
  colour_code: string;
}

interface Props {
  attendanceTimes: AttendanceTime[];
  holidays: Holiday[];
  attendanceCodes: AttendanceCode[];
  selectedDate: string;
  onDateSelect: (date: string) => void;
}

export default function DateScroller({
  attendanceTimes = [],
  holidays = [],
  attendanceCodes = [],
  selectedDate,
  onDateSelect,
}: Props) {

  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const dates = Array.from({ length: daysInMonth }, (_, i) => {
    const dateNumber = i + 1;
    const dateObj = new Date(year, month, dateNumber);

    const day = dateObj.toLocaleDateString("en-US", { weekday: "short" });

    const fullDate = `${year}-${String(month + 1).padStart(2, "0")}-${String(
      dateNumber
    ).padStart(2, "0")}`;

    return { date: dateNumber, day, fullDate };
  });

  const getAttendanceColor = (date: string) => {
    const attendance = attendanceTimes.find((item) => item.date === date);

    if (attendance) {
      const code = attendanceCodes.find(
        (c) => c.code === attendance.attendance
      );
      return code?.colour_code || "#F3F4F6";
    }

    const holiday = holidays.find((h) => h.start.split("T")[0] === date);

    if (holiday) return "#9E9E9E";

    return "#F3F4F6";
  };

  const getAttendanceLabel = (date: string) => {
    const attendance = attendanceTimes.find((item) => item.date === date);
    if (attendance) return attendance.attendance;

    const holiday = holidays.find((h) => h.start.split("T")[0] === date);
    if (holiday) return "H";

    return "";
  };

  return (
    <View style={styles.wrapper}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        {dates.map((item) => {

          const isActive = selectedDate === item.fullDate;
          const bgColor = isActive
            ? "#3B82F6"
            : "#f3f4f6";

          const label = getAttendanceLabel(item.fullDate);

          return (
            <Pressable
              key={item.date}
              onPress={() => onDateSelect(item.fullDate)}
              style={[styles.dateBox, { backgroundColor: bgColor }]}
            >
              <Text style={[styles.dateText, isActive && styles.activeText]}>
                {String(item.date).padStart(2, "0")}
              </Text>

              <Text style={[styles.dayText, isActive && styles.activeText]}>
                {item.day}
              </Text>

              {label !== "" && (
                <Text style={[styles.statusText, isActive && styles.activeText]}>
                  {label}
                </Text>
              )}
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginTop: 10, marginBottom: 20 },
  scrollContainer: { paddingHorizontal: 16 },

  dateBox: {
    width: 65,
    height: 85,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },

  dateText: { fontSize: 18, fontWeight: "600", color: "#111" },
  dayText: { fontSize: 13, color: "#6B7280" },

  statusText: {
    fontSize: 12,
    marginTop: 4,
    fontWeight: "600",
    color: "#222",
  },

  activeText: { color: "#fff" },
});