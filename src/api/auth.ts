/**
 * Mock API layer for authentication
 * Simulates real API behavior with network latency, errors, and edge cases
 */

import { AuthResponse, SendCodeResponse, User } from "@/types/auth";
import {
  API_ERRORS,
  VALID_CODES,
  CODE_EXPIRY_SECONDS,
  ERROR_TEST_CASES,
} from "./constants";
import {
  simulateNetworkLatency,
  generateMockToken,
  generateMockUser,
  checkForErrorCases,
  isValidPhoneFormat,
  isValidEmailFormat,
  isValidCodeFormat,
  shouldTimeout,
  simulateTimeout,
  isCodeExpired,
} from "./utils";
import { MOCK_USERS } from "./mockData";

/**
 * Google OAuth authentication
 * Simulates instant OAuth popup flow
 */
export const loginWithGoogle = async (): Promise<AuthResponse> => {
  try {
    await simulateNetworkLatency();

    // Simulate OAuth flow success
    const user: User = {
      id: `google_${Math.random().toString(36).substr(2, 9)}`,
      email: "user@gmail.com",
      name: "Google User",
      avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=google",
      provider: "google",
      createdAt: new Date().toISOString(),
    };

    const token = generateMockToken(user.id);

    return {
      success: true,
      data: { user, token },
    };
  } catch (error) {
    return {
      success: false,
      error: API_ERRORS.GOOGLE_AUTH_FAILED,
    };
  }
};

/**
 * Send verification code to phone number
 * Simulates SMS sending with various edge cases
 */
export const sendPhoneCode = async (
  phoneNumber: string
): Promise<SendCodeResponse> => {
  try {
    await simulateNetworkLatency();

    // Check for error test cases
    const errorCase = checkForErrorCases(phoneNumber);
    if (errorCase) {
      return {
        success: false,
        error: errorCase.error,
      };
    }

    // Validate phone format
    if (!isValidPhoneFormat(phoneNumber)) {
      return {
        success: false,
        error: API_ERRORS.INVALID_PHONE_FORMAT,
      };
    }

    // Success case
    return {
      success: true,
      data: {
        message: `Verification code sent to ${phoneNumber}`,
        expiresIn: CODE_EXPIRY_SECONDS,
      },
    };
  } catch (error) {
    return {
      success: false,
      error: API_ERRORS.SEND_CODE_FAILED,
    };
  }
};

/**
 * Verify phone number with code
 * Validates 6-digit code and authenticates user
 */
export const verifyPhoneCode = async (
  phoneNumber: string,
  code: string
): Promise<AuthResponse> => {
  try {
    await simulateNetworkLatency();

    // Test case: Simulate timeout
    if (shouldTimeout(phoneNumber)) {
      await simulateTimeout();
    }

    // Validate code format
    if (!isValidCodeFormat(code)) {
      return {
        success: false,
        error: API_ERRORS.INVALID_CODE_FORMAT,
      };
    }

    // Test case: Wrong code
    if (code === ERROR_TEST_CASES.INVALID_CODE) {
      return {
        success: false,
        error: API_ERRORS.INVALID_CREDENTIALS,
      };
    }

    // Test case: Expired code
    if (isCodeExpired(phoneNumber, code)) {
      return {
        success: false,
        error: API_ERRORS.CODE_EXPIRED,
      };
    }

    // Check for error test cases
    const errorCase = checkForErrorCases(phoneNumber);
    if (errorCase) {
      return errorCase;
    }

    // Valid codes
    if (!VALID_CODES.includes(code as (typeof VALID_CODES)[number])) {
      return {
        success: false,
        error: API_ERRORS.INVALID_CREDENTIALS,
      };
    }

    // Success case - generate or retrieve user
    const user =
      MOCK_USERS[phoneNumber] || generateMockUser(phoneNumber, "phone");
    const token = generateMockToken(user.id);

    return {
      success: true,
      data: { user, token },
    };
  } catch (error) {
    return {
      success: false,
      error: API_ERRORS.VERIFICATION_FAILED,
    };
  }
};

/**
 * Send verification code to email
 * Simulates email sending with various edge cases
 */
export const sendEmailCode = async (
  email: string
): Promise<SendCodeResponse> => {
  try {
    await simulateNetworkLatency();

    // Check for error test cases
    const errorCase = checkForErrorCases(email);
    if (errorCase) {
      return {
        success: false,
        error: errorCase.error,
      };
    }

    // Validate email format
    if (!isValidEmailFormat(email)) {
      return {
        success: false,
        error: API_ERRORS.INVALID_EMAIL_FORMAT,
      };
    }

    // Test case: Email doesn't exist
    if (email === ERROR_TEST_CASES.NOT_FOUND_EMAIL) {
      return {
        success: false,
        error: API_ERRORS.EMAIL_NOT_FOUND,
      };
    }

    // Success case
    return {
      success: true,
      data: {
        message: `Verification code sent to ${email}`,
        expiresIn: CODE_EXPIRY_SECONDS,
      },
    };
  } catch (error) {
    return {
      success: false,
      error: API_ERRORS.SEND_CODE_FAILED,
    };
  }
};

/**
 * Verify email with code
 * Validates 6-digit code and authenticates user
 */
export const verifyEmailCode = async (
  email: string,
  code: string
): Promise<AuthResponse> => {
  try {
    await simulateNetworkLatency();

    // Test case: Simulate timeout
    if (shouldTimeout(email)) {
      await simulateTimeout();
    }

    // Validate code format
    if (!isValidCodeFormat(code)) {
      return {
        success: false,
        error: API_ERRORS.INVALID_CODE_FORMAT,
      };
    }

    // Test case: Wrong code
    if (code === ERROR_TEST_CASES.INVALID_CODE) {
      return {
        success: false,
        error: API_ERRORS.INVALID_CREDENTIALS,
      };
    }

    // Test case: Expired code
    if (isCodeExpired(email, code)) {
      return {
        success: false,
        error: API_ERRORS.CODE_EXPIRED,
      };
    }

    // Check for error test cases
    const errorCase = checkForErrorCases(email);
    if (errorCase) {
      return errorCase;
    }

    // Valid codes
    if (!VALID_CODES.includes(code as (typeof VALID_CODES)[number])) {
      return {
        success: false,
        error: API_ERRORS.INVALID_CREDENTIALS,
      };
    }

    // Success case - generate or retrieve user
    const user = MOCK_USERS[email] || generateMockUser(email, "email");
    const token = generateMockToken(user.id);

    return {
      success: true,
      data: { user, token },
    };
  } catch (error) {
    return {
      success: false,
      error: API_ERRORS.VERIFICATION_FAILED,
    };
  }
};

/**
 * Logout - clears client-side state (no server call needed)
 */
export const logout = (): void => {
  // In a real app, this might invalidate the token on the server
  // For this mock, we just clear local state
  console.log("User logged out");
};

/**
 * Validate token - checks if token is still valid
 * In a real app, this would verify against the server
 */
export const validateToken = async (token: string): Promise<boolean> => {
  try {
    await simulateNetworkLatency();

    // Basic JWT structure check
    const parts = token.split(".");
    if (parts.length !== 3) {
      return false;
    }

    // Decode payload and check expiry
    try {
      const payload = JSON.parse(atob(parts[1]));
      const now = Math.floor(Date.now() / 1000);
      return payload.exp > now;
    } catch {
      return false;
    }
  } catch {
    return false;
  }
};

// Re-export constants for backward compatibility and convenience
export { API_ERRORS } from "./constants";
