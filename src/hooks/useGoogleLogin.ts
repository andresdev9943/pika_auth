import { useMutation } from "@tanstack/react-query";
import { loginWithGoogle } from "@/api/auth";
import useAuthStore from "@/store/authStore";
import { toast } from "sonner";

/**
 * Hook for Google authentication
 * Handles OAuth flow and automatic login on success
 */
export const useGoogleLogin = () => {
  const { login } = useAuthStore();

  return useMutation({
    mutationFn: loginWithGoogle,
    onSuccess: (data) => {
      if (data.success && data.data) {
        login(data.data.user, data.data.token);
        toast.success("Successfully logged in with Google!");
      } else {
        toast.error(data.error?.message || "Google login failed");
      }
    },
    onError: () => {
      toast.error("An unexpected error occurred");
    },
  });
};
