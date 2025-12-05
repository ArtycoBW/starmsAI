import { useMutation } from "@tanstack/react-query";
import api from "@/library/axios";
import { handleApiError } from "@/library/handleApiError";
import { toast } from "sonner";

interface RequestCodePayload {
  email: string;
}

export const useRequestCode = (onSuccess?: () => void) => {
  return useMutation({
    mutationFn: async (payload: RequestCodePayload) => {
      const { data } = await api.post("/api/auth/request-code/", payload);
      return data;
    },
    onSuccess: () => {
      toast.success("Verification code sent to your email.");
      onSuccess?.();
    },
    onError: (err) => {
      toast.error(handleApiError(err));
    },
  });
};
