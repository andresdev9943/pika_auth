/**
 * Authentication Hooks
 * Centralized exports for all auth-related React Query hooks
 */

export { useGoogleLogin } from "./useGoogleLogin";
export { useSendPhoneCode, useVerifyPhoneCode } from "./usePhoneAuth";
export { useSendEmailCode, useVerifyEmailCode } from "./useEmailAuth";
