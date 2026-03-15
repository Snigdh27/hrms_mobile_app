import API from "./api";

export const getProfile = async (token: string) => {

  const response = await API.get("/profile", {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  return response.data;
};