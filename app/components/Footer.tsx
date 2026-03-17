import { Ionicons } from "@expo/vector-icons";
import { usePathname, useRouter } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, View } from "react-native";

export default function Footer({ employee, onProfileClick, onHomeClick, activeScreen }: any) {
  const router = useRouter();
  const pathname = usePathname();
  const getColor = (screen: string) =>
    activeScreen === screen ? "#3B82F6" : "#6B7280";

  return (
    <View style={styles.footer}>
      <Pressable onPress={onHomeClick}>
      <Ionicons name="home" size={26} color={getColor("home")} />
      </Pressable>

      <Pressable>
        <Ionicons name="calendar-outline" size={26} color="#6B7280" />
      </Pressable>

      <Pressable style={styles.centerButton}>
        <Ionicons name="people-outline" size={30} color="white" />
      </Pressable>

      {/* Profile Navigation */}

      <Pressable>
        <Ionicons name="briefcase-outline" size={26} color="#6B7280" />
      </Pressable>

      <Pressable onPress={onProfileClick}>
      <Ionicons name="person-outline" size={26} color={getColor("profile")} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    height: 70,
    backgroundColor: "white",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
  },

  centerButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#3B82F6",
    justifyContent: "center",
    alignItems: "center",
    marginTop: -25,
  },
});