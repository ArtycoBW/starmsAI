import { useMutation } from "@tanstack/react-query";
import api from "@/library/axios";
import { handleApiError } from "@/library/handleApiError";
import { useRouter } from "next/navigation";

interface PasswordLoginPayload {
  challenge: string;
  password: string;
}

export const usePasswordLogin = (onSuccess?: () => void) => {
  const router = useRouter();

  return useMutation({
    mutationFn: async (payload: PasswordLoginPayload) => {
      const { data } = await api.post("/api/auth/password-login/", payload);
      if (data.access && data.refresh) {
        localStorage.setItem("access", data.access);
        localStorage.setItem("refresh", data.refresh);
      }
      return data;
    },

    onSuccess: () => {
      if (onSuccess) onSuccess();
      router.replace("/agents");
    },

    onError: handleApiError,
  });
};
