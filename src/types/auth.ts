/**
 * Authentication-related TypeScript interfaces and types
 */

export interface User {
  id: string;
  email?: string;
  phone?: string;
  name: string;
  avatarUrl?: string;
  provider: "google" | "phone" | "email";
  createdAt: string;
}

export interface AuthResponse {
  success: boolean;
  data?: {
    user: User;
    token: string;
  };
  error?: {
    code: number;
    message: string;
  };
}

export interface SendCodeResponse {
  success: boolean;
  data?: {
    message: string;
    expiresIn: number; // seconds until code expires
  };
  error?: {
    code: number;
    message: string;
  };
}

export interface VerifyCodeRequest {
  identifier: string; // email or phone
  code: string;
}

export type AuthMethod = "google" | "phone" | "email";

export interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  isAuthenticated: boolean;
}

export interface ApiError {
  code: number;
  message: string;
}
