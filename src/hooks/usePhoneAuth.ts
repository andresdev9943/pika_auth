import { useMutation } from "@tanstack/react-query";
import { sendPhoneCode, verifyPhoneCode } from "@/api/auth";
import useAuthStore from "@/store/authStore";
import { toast } from "sonner";

/**
 * Hook for sending phone verification code
 * Returns mutation for SMS code delivery
 */
export const useSendPhoneCode = () => {
  return useMutation({
    mutationFn: (phoneNumber: string) => sendPhoneCode(phoneNumber),
  });
};

/**
 * Hook for verifying phone code
 * Handles authentication and automatic login on success
 */
export const useVerifyPhoneCode = () => {
  const { login } = useAuthStore();

  return useMutation({
    mutationFn: ({
      phoneNumber,
      code,
    }: {
      phoneNumber: string;
      code: string;
    }) => verifyPhoneCode(phoneNumber, code),
    onSuccess: (data) => {
      if (data.success && data.data) {
        login(data.data.user, data.data.token);
        toast.success("Successfully logged in!");
      }
    },
  });
};
