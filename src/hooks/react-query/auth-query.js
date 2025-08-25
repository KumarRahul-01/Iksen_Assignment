// Query functions for LogIn and SignUp

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { login } from "../../api/functions/login";
import { register } from "../../api/functions/register";
import { useNavigate } from "react-router-dom";

export const useLoginQuery = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      localStorage.setItem("token", data.token);
      navigate("/products");
      queryClient.invalidateQueries(["user"]);
    },
  });
};

export const useRegisterQuery = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  return useMutation({
    mutationFn: register,
    onSuccess: () => {
      navigate("/signin");
      queryClient.invalidateQueries(["user"]);
    },
  });
};


