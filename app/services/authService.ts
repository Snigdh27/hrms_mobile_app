import API from "./api";

export const loginUser = async (user_name: string, password: string) => {

  const payload = {
    user_name: user_name,
    password: password
  };

  const response = await API.post("/login", payload);

  return response.data;
};

export const logoutUser = async () => {

  const response = await API.post("/logout", {});

  return response.data;

};