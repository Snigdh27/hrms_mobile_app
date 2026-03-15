import { View, Text, StyleSheet, Pressable } from "react-native";
import { router } from "expo-router";

export default function Header({ employee }: any) {

  const emp = employee.employee_rec;

  const fullName = `${emp.first_name} ${emp.last_name}`;

  const initials =
    emp.first_name.charAt(0) + emp.last_name.charAt(0);

  const role = employee.user_details.account_status;

  return (
    <Pressable
      style={styles.container}
      onPress={() =>
        router.push({
          pathname: "/profile",
          params: { employee: JSON.stringify(employee) }
        })
      }
    >
      <View style={styles.avatar}>
        <Text style={styles.initials}>{initials}</Text>
      </View>

      <View>
        <Text style={styles.name}>{fullName}</Text>
        <Text style={styles.role}>{emp.job_title}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({

  container: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#0B0F19"
  },

  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12
  },

  initials: {
    color: "white",
    fontSize: 18,
    fontWeight: "700"
  },

  name: {
    color: "white",
    fontSize: 18,
    fontWeight: "600"
  },

  role: {
    color: "#9CA3AF",
    fontSize: 14
  }

});