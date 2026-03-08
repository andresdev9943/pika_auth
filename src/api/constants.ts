/**
 * API Constants
 * Centralized configuration and error definitions
 */

import { ApiError } from "@/types/auth";

/**
 * Network simulation configuration
 */
export const NETWORK_CONFIG = {
  MIN_LATENCY: 300, // Minimum response time in ms
  MAX_LATENCY: 1200, // Maximum response time in ms
  TIMEOUT_THRESHOLD: 5000, // Timeout threshold in ms
} as const;

/**
 * Valid verification codes for testing
 */
export const VALID_CODES = ["123456", "111111", "999999"] as const;

/**
 * Code expiration time in seconds
 */
export const CODE_EXPIRY_SECONDS = 300; // 5 minutes

/**
 * JWT token expiration time in seconds
 */
export const TOKEN_EXPIRY_SECONDS = 3600; // 1 hour

/**
 * Email validation regex pattern
 */
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Verification code validation regex (6 digits)
 */
export const CODE_REGEX = /^\d{6}$/;

/**
 * API error messages and codes
 * Exported for use throughout the application
 */
export const API_ERRORS: Record<string, ApiError> = {
  // 400 - Bad Request
  INVALID_EMAIL_FORMAT: {
    code: 400,
    message: "Invalid email format.",
  },
  INVALID_PHONE_FORMAT: {
    code: 400,
    message: "Invalid phone number format.",
  },
  INVALID_CODE_FORMAT: {
    code: 400,
    message: "Invalid code format. Must be 6 digits.",
  },

  // 401 - Unauthorized
  INVALID_CREDENTIALS: {
    code: 401,
    message: "Invalid verification code.",
  },

  // 403 - Forbidden
  EMAIL_NOT_VERIFIED: {
    code: 403,
    message: "Email not verified. Check your inbox.",
  },

  // 404 - Not Found
  EMAIL_NOT_FOUND: {
    code: 404,
    message: "Email address not found.",
  },

  // 410 - Gone
  CODE_EXPIRED: {
    code: 410,
    message: "Verification code has expired. Request a new one.",
  },

  // 423 - Locked
  ACCOUNT_LOCKED: {
    code: 423,
    message: "Account is locked. Contact support.",
  },

  // 429 - Too Many Requests
  RATE_LIMITED: {
    code: 429,
    message: "Too many requests. Please try again later.",
  },

  // 500 - Internal Server Error
  SERVER_ERROR: {
    code: 500,
    message: "Server error. Please try again later.",
  },
  GOOGLE_AUTH_FAILED: {
    code: 500,
    message: "Google authentication failed. Please try again.",
  },
  SEND_CODE_FAILED: {
    code: 500,
    message: "Failed to send verification code. Please try again.",
  },
  VERIFICATION_FAILED: {
    code: 500,
    message: "Verification failed. Please try again.",
  },
};

/**
 * Test identifiers for triggering specific error scenarios
 */
export const ERROR_TEST_CASES = {
  SERVER_ERROR_EMAIL: "error@500.com",
  SERVER_ERROR_PHONE: "+15555550500",
  UNVERIFIED_EMAIL: "test@unverified.com",
  RATE_LIMITED_EMAIL: "test@ratelimit.com",
  RATE_LIMITED_PHONE: "+15555550429",
  LOCKED_EMAIL: "locked@example.com",
  LOCKED_PHONE: "+15555550locked",
  NOT_FOUND_EMAIL: "notfound@example.com",
  EXPIRED_EMAIL: "expired@example.com",
  EXPIRED_PHONE: "+15555550expired",
  TIMEOUT_EMAIL: "timeout@example.com",
  TIMEOUT_PHONE: "+15555550timeout",
  INVALID_CODE: "000000",
  EXPIRED_CODE_WITH_SPECIAL_USER: "111111",
} as const;
