// Get Single Product function
import { axiosInstance } from "../axiosInstance/axiosInstance";
import { endPoints } from "../endPoints/endPoints";

export const getProductDetails = async (id) => {
  console.log(id);

  try {
    const { data } = await axiosInstance.post(
      endPoints.products.productDetails,
      { product_id: id }
    );
    return data;
  } catch (error) {
    console.log(error);
  }
};
