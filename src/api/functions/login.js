// Login function
import { axiosInstance } from "../axiosInstance/axiosInstance";
import { endPoints } from "../endPoints/endPoints";
export const login = async (user) => {
  console.log(user);

  try {
    const { data } = await axiosInstance.post(endPoints.auth.login, user);
    return data;
  } catch (error) {
    console.log(error);
  }
};
