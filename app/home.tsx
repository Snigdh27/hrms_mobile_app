import { useEffect, useState } from "react";
import { View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { getEmployeeDetails } from "./services/employeeService";
import Header from "./components/Header";

export default function Home() {

  const { employeeId, token } = useLocalSearchParams();

  const [employee, setEmployee] = useState<any>(null);

  useEffect(() => {

    const loadEmployee = async () => {

      const response = await getEmployeeDetails(
        Number(employeeId),
        token as string
      );

      setEmployee(response.msg.employee_info);

    };

    loadEmployee();

  }, []);

  if (!employee) return null;

  return (
    <View style={{ flex:1 }}>

      <Header employee={employee} />

    </View>
  );
}