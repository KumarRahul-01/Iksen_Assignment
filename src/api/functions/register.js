// Register user
import { axiosInstance } from "../axiosInstance/axiosInstance";
import { endPoints } from "../endPoints/endPoints";

export const register = async (user) => {
  const { confirmPassword, ...userData } = user;

  try {
    const { data } = await axiosInstance.post(
      endPoints.auth.register,
      userData
    );
    return data;
  } catch (error) {
    console.log(error);
  }
};
