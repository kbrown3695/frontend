// src/types/auth.types.ts
export interface UserProfile {
  phone?: string;
  location?: string;
  bio?: string;
  avatar?: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'user' | 'super_admin';
  isWhitelisted: boolean;
  subscribed: boolean;
  emailVerified?: boolean;
  active?: boolean;
  deactivatedAt?: string;
  deactivatedBy?: string;
  deactivationType?: 'user_initiated' | 'admin' | 'super_admin_action';
  createdAt: string;
  profile?: UserProfile;
  token?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface ApiResponse {
  success: boolean;
  message: string;
  code?: string;
}

export interface AuthError {
  message: string;
  code?: string;
  retryAfter?: number;
}

export interface AuthContextType {
  // State
  user: User | null;
  loading: boolean;
  error: AuthError | null;
  isAuthenticated: boolean;

  // Auth methods
  register: (name: string, email: string, password: string) => Promise<void>;
  login: (email: string, password: string) => Promise<AuthResponse>;
  logout: () => Promise<void>;
  refreshToken: (refreshToken: string) => Promise<AuthResponse>;

  // User management
  getCurrentUser: () => Promise<User>;
  updateProfile: (data: {
    name?: string;
    email?: string;
    phone?: string;
    location?: string;
    bio?: string;
    avatar?: string;
  }) => Promise<User>;
  changePassword: (
    currentPassword: string,
    newPassword: string,
  ) => Promise<ApiResponse>;
  deactivateAccount: () => Promise<ApiResponse>;

  // Password reset
  forgotPassword: (email: string) => Promise<ApiResponse>;
  resetPassword: (token: string, newPassword: string) => Promise<ApiResponse>;

  // Email verification
  verifyEmail: (token: string) => Promise<ApiResponse>;
  resendVerification: (email: string) => Promise<ApiResponse>;

  // Account status
  checkAccountStatus: (email: string) => Promise<{
    deactivated: boolean;
    deactivatedAt?: string;
    deactivationType?: string;
    canBeReactivated?: boolean;
    exists?: boolean;
    active?: boolean;
  }>;

  // Utilities
  clearError: () => void;
  isTokenValid: () => boolean;
}
