/**
 * Public API exports
 * Centralized export point for authentication API
 */

// API functions
export {
  loginWithGoogle,
  sendPhoneCode,
  verifyPhoneCode,
  sendEmailCode,
  verifyEmailCode,
  logout,
  validateToken,
} from "./auth";

// Constants
export {
  API_ERRORS,
  NETWORK_CONFIG,
  VALID_CODES,
  CODE_EXPIRY_SECONDS,
  TOKEN_EXPIRY_SECONDS,
  EMAIL_REGEX,
  CODE_REGEX,
  ERROR_TEST_CASES,
} from "./constants";

// Utilities (exported for testing or advanced usage)
export {
  simulateNetworkLatency,
  generateMockToken,
  generateMockUser,
  isValidPhoneFormat,
  isValidEmailFormat,
  isValidCodeFormat,
} from "./utils";

// Mock data (exported for testing)
export { MOCK_USERS } from "./mockData";
