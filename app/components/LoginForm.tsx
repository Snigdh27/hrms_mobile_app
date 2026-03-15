import { useState } from "react";
import { router } from "expo-router";
import { loginUser } from "../services/authService";
import MD5 from "crypto-js/md5";
import { View, Text, TextInput, Pressable, StyleSheet } from "react-native";

export default function LoginForm({ theme }: any) {
const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {

    try {

      const hashedPassword = MD5(MD5(password).toString()).toString();

      const response = await loginUser(email, hashedPassword);

      if (response.errCode === 0) {

        const token = response.token;
        const employeeId = response.user_details.employee_id;

        router.push({
          pathname: "/home",
          params: {
            token: token,
            employeeId: employeeId,
          }
        });

      }

    } catch (error) {
      console.log("Login Error", error);
    }
  };
  const [passwordVisible, setPasswordVisible] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: theme.text }]}>
        Welcome Back 👋
      </Text>

      <Text style={[styles.subtitle, { color: theme.subText }]}>
        Hello there, login to continue
      </Text>

      <TextInput
        placeholder="Email Address"
        placeholderTextColor={theme.subText}
        value={email}
        onChangeText={setEmail}
        style={[
          styles.input,
          {
            backgroundColor: theme.inputBackground,
            borderColor: theme.border,
            color: theme.text
          }
        ]}
      />

      <View
        style={[
          styles.input,
          {
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: theme.inputBackground,
            borderColor: theme.border
          }
        ]}
      >
        <TextInput
          placeholder="Password"
          placeholderTextColor={theme.subText}
          secureTextEntry={!passwordVisible}
          style={{ flex: 1, color: theme.text }}
          value={password}
        onChangeText={setPassword}
        />

        <Pressable onPress={() => setPasswordVisible(!passwordVisible)}>
          <Text>{passwordVisible ? "🙈" : "👁️"}</Text>
        </Pressable>
      </View>

      <Pressable onPress={handleLogin} style={[styles.button, { backgroundColor: theme.primary }]}>
        <Text style={styles.buttonText}>Login</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    marginTop: 40
  },

  title: {
    fontSize: 30,
    fontWeight: "700",
    marginBottom: 10
  },

  subtitle: {
    fontSize: 14,
    marginBottom: 30
  },

  input: {
    borderWidth: 1.5,
    borderRadius: 12,
    padding: 14,
    marginBottom: 16
  },

  button: {
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10
  },

  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600"
  }
});