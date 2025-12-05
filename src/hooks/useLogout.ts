import { useMutation } from "@tanstack/react-query";
import api from "@/library/axios";
import { toast } from "sonner";
import { handleApiError } from "@/library/handleApiError";

export const useLogout = (onSuccess?: () => void) => {
  return useMutation({
    mutationFn: async () => {
      const { data } = await api.post("/api/auth/logout/");
      localStorage.removeItem("token");
      return data;
    },
    onSuccess: () => {
      toast.success("Logged out successfully!");
      onSuccess?.();
    },
    onError: (err) => {
      toast.error(handleApiError(err));
    },
  });
};
