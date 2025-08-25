// Get All Products function
import { axiosInstance } from "../axiosInstance/axiosInstance";
import { endPoints } from "../endPoints/endPoints";

export const getProducts = async (info) => {
  try {
    const { data } = await axiosInstance.post(
      endPoints.products.products,
      info
    );
    return data;
  } catch (error) {
    console.log(error);
  }
};
