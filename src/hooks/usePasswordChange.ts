import { useMutation } from "@tanstack/react-query";
import api from "@/library/axios";
import { handleApiError } from "@/library/handleApiError";
import { toast } from "sonner";

interface PasswordChangePayload {
  current_password?: string;
  new_password: string;
  new_password2: string;
}

export const usePasswordChange = (onSuccess?: () => void) => {
  return useMutation({
    mutationFn: async (payload: PasswordChangePayload) => {
      const { data } = await api.post("/api/auth/password-change/", payload);
      return data;
    },
    onSuccess: () => {
      toast.success("Password successfully reset!");
      onSuccess?.();
    },
    onError: (err) => {
      toast.error(handleApiError(err));
    },
  });
};
