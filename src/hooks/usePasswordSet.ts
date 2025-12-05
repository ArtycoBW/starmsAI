import { useMutation } from "@tanstack/react-query";
import api from "@/library/axios";
import { handleApiError } from "@/library/handleApiError";
import { toast } from "sonner";

interface PasswordSetPayload {
  challenge: string;
  new_password: string;
}

export const usePasswordSet = (onSuccess?: () => void) => {
  return useMutation({
    mutationFn: async (payload: PasswordSetPayload) => {
      const { data } = await api.post("/api/auth/password-set/", payload);
      if (data.access && data.refresh) {
        localStorage.setItem("access", data.access);
        localStorage.setItem("refresh", data.refresh);
      }
      return data;
    },
    onSuccess: () => {
      toast.success("Password successfully set!");
      onSuccess?.();
    },
    onError: (err) => {
      toast.error(handleApiError(err));
    },
  });
};
