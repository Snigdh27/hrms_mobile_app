import { useLocalSearchParams } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { View } from "react-native";
import AttendanceCard from "./components/AttendanceCard";
import DateScroller from "./components/DateScroller";
import EmployeeDetail from "./components/EmployeeDetail";
import Footer from "./components/Footer";
import Header from "./components/Header";
import SwipeCheckIn from "./components/SwipeCheckIn";
import SwipeCheckout from "./components/SwipeCheckout";
import {
  getAttendanceClockTimes,
  getAttendanceCodes,
  getHolidays,
} from "./services/attendanceService";
import { getEmployeeDetails } from "./services/employeeService";

export default function Home() {

  const { employeeId, token } = useLocalSearchParams();

  const [employee, setEmployee] = useState<any>(null);
  const [attendanceCodes, setAttendanceCodes] = useState<any[]>([]);
  const [attendanceTimes, setAttendanceTimes] = useState<any[]>([]);
  const [holidays, setHolidays] = useState<any[]>([]);
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [activeScreen, setActiveScreen] = useState<"home" | "profile">("home");

  const fetchAttendance = async () => {
    const fromDate = "2026-03-01";
    const toDate = "2026-04-11";
  
    const attendanceRes = await getAttendanceClockTimes(
      Number(employeeId),
      fromDate,
      toDate,
      token as string
    );
  
    setAttendanceTimes(attendanceRes.data);
  };

  useEffect(() => {

    const loadEmployee = async () => {

      const response = await getEmployeeDetails(
        Number(employeeId),
        token as string
      );

      setEmployee(response.msg.employee_info);

      const fromDate = "2026-03-01";
      const toDate = "2026-04-11";

      const codesRes = await getAttendanceCodes(
        Number(employeeId),
        token as string
      );

      const attendanceRes = await getAttendanceClockTimes(
        Number(employeeId),
        fromDate,
        toDate,
        token as string
      );

      const holidayRes = await getHolidays(
        Number(employeeId),
        fromDate,
        toDate,
        token as string
      );

      setAttendanceCodes(codesRes.data);
      setAttendanceTimes(attendanceRes.data);
      setHolidays(holidayRes.data);


    };


    loadEmployee();

  }, []);

  const today = new Date().toISOString().split("T")[0];
  const isCheckedInToday = useMemo(() => {
  return attendanceTimes.some(
    (item: any) => item.date === today && item.in_time
    );
  }, [attendanceTimes]);

  const isCheckInTodayButNotCheckOut = useMemo(()=> {
    return attendanceTimes.some(
      (item:any) => item.date === today && item.in_time && !item.out_time
    )
  },[attendanceTimes]);

  if (!employee) return null;

  return (
    <View style={{ flex:1 }}>

      <Header employee={employee} />

      {activeScreen == "home" && (<>
      <DateScroller attendanceTimes={attendanceTimes} holidays={holidays} attendanceCodes={attendanceCodes} selectedDate={selectedDate} onDateSelect={setSelectedDate}/>
      <AttendanceCard attendanceTimes={attendanceTimes} attendanceCodes={attendanceCodes} selectedDate={selectedDate}/>
      {selectedDate == today && !isCheckedInToday && (
        <SwipeCheckIn userId={Number(employeeId)}
        token={token as string}
        selectedDate={selectedDate}
        onSuccess={fetchAttendance}/>
      )}
      {selectedDate == today && isCheckInTodayButNotCheckOut && (
        <SwipeCheckout userId={Number(employeeId)}
        token={token as string}
        selectedDate={selectedDate}
        onSuccess={fetchAttendance}
        />
      )}

      </>)}

      {activeScreen == "profile" && (
        <>
        <EmployeeDetail employee={employee} />
        </>
      )}
      <Footer employee={employee} onProfileClick={() => setActiveScreen("profile")} onHomeClick={() => setActiveScreen("home")} activeScreen = {activeScreen}/>

    </View>
  );
}