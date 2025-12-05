import { useMutation } from "@tanstack/react-query";
import api from "@/library/axios";
import { handleApiError } from "@/library/handleApiError";
import { toast } from "sonner";

interface VerifyCodePayload {
  email: string;
  code: string;
}

export const useVerifyCode = (onSuccess?: (challenge: string) => void) => {
  return useMutation({
    mutationFn: async (payload: VerifyCodePayload) => {
      const { data } = await api.post("/api/auth/verify-code/", payload);
      if (data.access && data.refresh) {
        localStorage.setItem("access", data.access);
        localStorage.setItem("refresh", data.refresh);
      }
      return data;
    },
    onSuccess: (data) => {
      const challenge = data?.challenge;
      toast.success("Code verified successfully!");
      if (challenge) onSuccess?.(challenge);
    },
    onError: (err) => {
      toast.error(handleApiError(err));
    },
  });
};
