import { View, StyleSheet } from "react-native";
import { useState } from "react";
import LoginForm from "./components/LoginForm";
import ThemeToggle from "./components/ThemeToggle";
import { lightTheme, darkTheme } from "./constants/theme";

export default function LoginScreen() {

  const [isDark, setIsDark] = useState(false);

  const theme = isDark ? darkTheme : lightTheme;

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>

      <ThemeToggle
        isDark={isDark}
        toggleTheme={() => setIsDark(!isDark)}
      />

      <LoginForm theme={theme} />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 24,
    justifyContent: "center"
  }

});