import { useMutation } from "@tanstack/react-query";
import api from "@/library/axios";

export const useRefreshToken = () => {
  return useMutation({
    mutationFn: async () => {
      const { data } = await api.post("/api/auth/refresh/");
      localStorage.setItem("token", data.token);
      return data;
    },
  });
};
