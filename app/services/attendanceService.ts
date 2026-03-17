import API from "./api";

export const getAttendanceCodes = async (userId: number, token: string) => {
  const response = await API.post(
    "/get_attendance_codes_data",
    { user_id: userId },
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );

  return response.data;
};

export const getAttendanceClockTimes = async (
  userId: number,
  fromDate: string,
  toDate: string,
  token: string
) => {
  const response = await API.post(
    "/get_attendance_clock_times",
    {
      user_id: userId,
      from_date: fromDate,
      to_date: toDate,
    },
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );

  return response.data;
};

export const getHolidays = async (
  userId: number,
  fromDate: string,
  toDate: string,
  token: string
) => {
  const response = await API.post(
    "/holiday/get_all_holidays_for_user",
    {
      user_id: userId,
      from_date: fromDate,
      to_date: toDate,
    },
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );

  return response.data;
};