import { View, Text, ScrollView } from "react-native";
import { useLocalSearchParams } from "expo-router";

export default function Profile() {

  const { employee } = useLocalSearchParams();

  const data = JSON.parse(employee as string);

  const emp = data.employee_rec;

  return (

    <ScrollView style={{ padding:20 }}>

      <Text>Employee ID: {emp.employee_id}</Text>
      <Text>Gender: {emp.gender}</Text>
      <Text>DOB: {emp.dob}</Text>
      <Text>Designation: {emp.job_title}</Text>
      <Text>Joining Date: {emp.start_date}</Text>

      <Text>Father Name: {emp.additional_details.father_name}</Text>

      <Text>PAN: {emp.additional_details.pan}</Text>
      <Text>Aadhar: {emp.additional_details.aadhar_number}</Text>
      <Text>Passport: {emp.passport_number}</Text>

    </ScrollView>

  );
}