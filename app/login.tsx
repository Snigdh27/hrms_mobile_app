import { StyleSheet, View } from "react-native";
import LoginForm from "./components/LoginForm";
import { darkTheme } from "./constants/theme";

export default function LoginScreen() {

  const isDark = true
  const theme = darkTheme

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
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