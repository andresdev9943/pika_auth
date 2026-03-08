import { useMutation } from "@tanstack/react-query";
import { sendEmailCode, verifyEmailCode } from "@/api/auth";
import useAuthStore from "@/store/authStore";
import { toast } from "sonner";

/**
 * Hook for sending email verification code
 * Returns mutation for email code delivery
 */
export const useSendEmailCode = () => {
  return useMutation({
    mutationFn: (email: string) => sendEmailCode(email),
  });
};

/**
 * Hook for verifying email code
 * Handles authentication and automatic login on success
 */
export const useVerifyEmailCode = () => {
  const { login } = useAuthStore();

  return useMutation({
    mutationFn: ({ email, code }: { email: string; code: string }) =>
      verifyEmailCode(email, code),
    onSuccess: (data) => {
      if (data.success && data.data) {
        login(data.data.user, data.data.token);
        toast.success("Successfully logged in!");
      }
    },
  });
};
