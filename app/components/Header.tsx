import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { logoutUser } from "../services/authService";

export default function Header({ employee }: any) {

  const emp = employee.employee_rec;

  const fullName = `${emp.first_name} ${emp.last_name}`;

  const initials =
    emp.first_name.charAt(0) + emp.last_name.charAt(0);

  const role = employee.user_details.account_status;

  const handleLogout = async () => {
    try {
      await logoutUser();
  
      // await AsyncStorage.removeItem("token");
  
      router.replace("/login");
  
    } catch (error) {
      console.log("Logout error:", error);
    }
  };
  return (
    <View style={styles.container}>

      {/* Profile Section */}
      <Pressable
        style={styles.profileSection}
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

      {/* Icons Section */}
      <View style={styles.iconsContainer}>

        <Pressable style={styles.icon}>
          <Ionicons name="notifications-outline" size={24} color="white" />
        </Pressable>

        <Pressable style={styles.icon} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={24} color="white" />
        </Pressable>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    backgroundColor: "#0B0F19"
  },

  profileSection: {
    flexDirection: "row",
    alignItems: "center"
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
  },

  iconsContainer: {
    flexDirection: "row"
  },

  icon: {
    marginLeft: 16
  }

});