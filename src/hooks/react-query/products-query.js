// Query fucntions for all products and product details
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { getProducts } from "../../api/functions/getProducts";
import { getProductDetails } from "../../api/functions/productDetails";

export const useGetProductsQuery = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: getProducts,
    onSuccess: () => {
      queryClient.invalidateQueries(["products"]);
    },
  });
};

export const useGetProductDetailsQuery = (id) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: getProductDetails,
    onSuccess: () => {
      queryClient.invalidateQueries(["products"]);
    },
  });
};
