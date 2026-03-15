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