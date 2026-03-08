/**
 * Mock data for authentication testing
 */

import { User } from "@/types/auth";

/**
 * Mock user database
 * Pre-configured test users for consistent testing
 */
export const MOCK_USERS: Record<string, User> = {
  "test@example.com": {
    id: "user_1",
    email: "test@example.com",
    name: "Test User",
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=test",
    provider: "email",
    createdAt: new Date().toISOString(),
  },
  "+15555551234": {
    id: "user_2",
    phone: "+15555551234",
    name: "Phone User",
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=phone",
    provider: "phone",
    createdAt: new Date().toISOString(),
  },
};
