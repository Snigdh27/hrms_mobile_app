import { Pressable, Text } from "react-native";

export default function ThemeToggle({ toggleTheme, isDark }: any) {
  return (
    <Pressable onPress={toggleTheme}>
      <Text style={{ fontSize: 16 }}>
        {isDark ? "🌙 Dark" : "☀️ Light"}
      </Text>
    </Pressable>
  );
}