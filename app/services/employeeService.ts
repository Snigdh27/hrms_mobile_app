import API from "./api";

export const getEmployeeDetails = async (employeeId: number, token: string) => {

  const payload = {
    employee_id: employeeId
  };

  const response = await API.post(
    "/get_internal_org_employee_heirarchy_rec",
    payload,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  return response.data;
};

export const clockInAttendance = async ( userId: number, date: string, token: string, attendance: string = "Default") => {
  const payload = {
    user_id: userId,
    clock_in_time: new Date().toISOString(),
    date: date,
    attendance: attendance
  };

  const response = await API.post(
    "/attendance_clock_in",
    payload,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  return response.data;
};

export const clockOutAttendance = async ( userId: number, date: string, token: string, attendance: string = "Default") => {
  const payload = {
    user_id: userId,
    clock_out_time: new Date().toISOString(),
    date: date,
    attendance: attendance
  };

  const response = await API.post(
    "/attendance_clock_out",
    payload,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  return response.data;
};