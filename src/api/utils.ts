/**
 * Utility functions for authentication API
 */

import { User, AuthResponse } from "@/types/auth";
import {
  NETWORK_CONFIG,
  TOKEN_EXPIRY_SECONDS,
  API_ERRORS,
  ERROR_TEST_CASES,
} from "./constants";

/**
 * Simulates network latency with random delay
 * @returns Promise that resolves after a random delay
 */
export const simulateNetworkLatency = async (): Promise<void> => {
  const delay =
    Math.random() * (NETWORK_CONFIG.MAX_LATENCY - NETWORK_CONFIG.MIN_LATENCY) +
    NETWORK_CONFIG.MIN_LATENCY;
  await new Promise((resolve) => setTimeout(resolve, delay));
};

/**
 * Generates a mock JWT token
 * @param userId - User ID to encode in the token
 * @returns Mock JWT token string
 */
export const generateMockToken = (userId: string): string => {
  const header = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const payload = btoa(
    JSON.stringify({
      sub: userId,
      exp: Math.floor(Date.now() / 1000) + TOKEN_EXPIRY_SECONDS,
      iat: Math.floor(Date.now() / 1000),
    })
  );
  const signature = btoa("mock_signature_" + userId);
  return `${header}.${payload}.${signature}`;
};

/**
 * Generates a mock user based on email or phone
 * @param identifier - Email or phone number
 * @param provider - Authentication provider type
 * @returns Mock user object
 */
export const generateMockUser = (
  identifier: string,
  provider: "google" | "phone" | "email"
): User => {
  const isEmail = identifier.includes("@");
  return {
    id: `user_${Math.random().toString(36).substr(2, 9)}`,
    email: isEmail ? identifier : undefined,
    phone: !isEmail ? identifier : undefined,
    name: isEmail ? identifier.split("@")[0] : `User ${identifier.slice(-4)}`,
    avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${identifier}`,
    provider,
    createdAt: new Date().toISOString(),
  };
};

/**
 * Checks for specific error test cases
 * @param identifier - Email or phone number to check
 * @returns AuthResponse with error if test case matched, null otherwise
 */
export const checkForErrorCases = (identifier: string): AuthResponse | null => {
  // Test case: Server error
  if (
    identifier === ERROR_TEST_CASES.SERVER_ERROR_EMAIL ||
    identifier === ERROR_TEST_CASES.SERVER_ERROR_PHONE
  ) {
    return {
      success: false,
      error: API_ERRORS.SERVER_ERROR,
    };
  }

  // Test case: Unverified email
  if (identifier === ERROR_TEST_CASES.UNVERIFIED_EMAIL) {
    return {
      success: false,
      error: API_ERRORS.EMAIL_NOT_VERIFIED,
    };
  }

  // Test case: Rate limited
  if (
    identifier === ERROR_TEST_CASES.RATE_LIMITED_EMAIL ||
    identifier === ERROR_TEST_CASES.RATE_LIMITED_PHONE
  ) {
    return {
      success: false,
      error: API_ERRORS.RATE_LIMITED,
    };
  }

  // Test case: Account locked
  if (
    identifier === ERROR_TEST_CASES.LOCKED_EMAIL ||
    identifier === ERROR_TEST_CASES.LOCKED_PHONE
  ) {
    return {
      success: false,
      error: API_ERRORS.ACCOUNT_LOCKED,
    };
  }

  return null;
};

/**
 * Validates phone number format
 * @param phoneNumber - Phone number to validate
 * @returns True if valid, false otherwise
 */
export const isValidPhoneFormat = (phoneNumber: string): boolean => {
  return phoneNumber.startsWith("+") && phoneNumber.length >= 10;
};

/**
 * Validates email format
 * @param email - Email to validate
 * @returns True if valid, false otherwise
 */
export const isValidEmailFormat = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validates verification code format
 * @param code - Verification code to validate
 * @returns True if valid, false otherwise
 */
export const isValidCodeFormat = (code: string): boolean => {
  return /^\d{6}$/.test(code);
};

/**
 * Checks if verification should timeout (for testing)
 * @param identifier - Email or phone number
 * @returns True if should timeout, false otherwise
 */
export const shouldTimeout = (identifier: string): boolean => {
  return (
    identifier === ERROR_TEST_CASES.TIMEOUT_EMAIL ||
    identifier === ERROR_TEST_CASES.TIMEOUT_PHONE
  );
};

/**
 * Simulates a timeout delay
 * @returns Promise that resolves after timeout threshold + buffer
 */
export const simulateTimeout = async (): Promise<void> => {
  await new Promise((resolve) =>
    setTimeout(resolve, NETWORK_CONFIG.TIMEOUT_THRESHOLD + 1000)
  );
};

/**
 * Checks if code has expired (for testing specific scenarios)
 * @param identifier - Email or phone number
 * @param code - Verification code
 * @returns True if expired, false otherwise
 */
export const isCodeExpired = (identifier: string, code: string): boolean => {
  return (
    code === ERROR_TEST_CASES.EXPIRED_CODE_WITH_SPECIAL_USER &&
    (identifier === ERROR_TEST_CASES.EXPIRED_EMAIL ||
      identifier === ERROR_TEST_CASES.EXPIRED_PHONE)
  );
};
