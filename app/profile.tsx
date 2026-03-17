import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import EmployeeDetail from "./components/EmployeeDetail";

export default function Profile() {

  const router = useRouter();
  const { employee } = useLocalSearchParams();

  const data = JSON.parse(employee as string);
  const emp = data.employee_rec;

  const fullName = `${emp.first_name} ${emp.last_name}`;
  const initials =
    emp.first_name.charAt(0) + emp.last_name.charAt(0);

  return (
    <ScrollView style={styles.container}>

      {/* Top Header Row */}

      <View style={styles.topBar}>

        <Pressable
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={22} color="white" />
        </Pressable>

      </View>


      {/* Profile Header */}

      <View style={styles.header}>

        <View style={styles.avatar}>
          <Text style={styles.initials}>{initials}</Text>
        </View>

        <Text style={styles.name}>{fullName}</Text>
        <Text style={styles.role}>{emp.job_title}</Text>

      </View>


      {/* Employee Information */}

     <EmployeeDetail employee={data} />

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    backgroundColor:"#0B0F19",
    padding:20
  },

  topBar:{
    marginBottom:10
  },

  backButton:{
    width:40,
    height:40,
    borderRadius:20,
    backgroundColor:"#111827",
    justifyContent:"center",
    alignItems:"center"
  },

  header:{
    alignItems:"center",
    marginBottom:30
  },

  avatar:{
    width:90,
    height:90,
    borderRadius:45,
    backgroundColor:"#2563EB",
    justifyContent:"center",
    alignItems:"center",
    marginBottom:10
  },

  initials:{
    color:"white",
    fontSize:30,
    fontWeight:"700"
  },

  name:{
    fontSize:22,
    color:"white",
    fontWeight:"600"
  },

  role:{
    fontSize:14,
    color:"#9CA3AF"
  },

  card:{
    backgroundColor:"#111827",
    padding:16,
    borderRadius:14,
    marginBottom:16
  },

  sectionTitle:{
    color:"#60A5FA",
    fontSize:16,
    marginBottom:10,
    fontWeight:"600"
  },

  row:{
    flexDirection:"row",
    justifyContent:"space-between",
    paddingVertical:8
  },

  label:{
    color:"#9CA3AF",
    fontSize:14
  },

  value:{
    color:"white",
    fontSize:14,
    fontWeight:"500"
  }

});