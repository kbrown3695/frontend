/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-refresh/only-export-components */
// src/context/AuthContext.tsx
import {
  createContext,
  useContext,
  useState,
  useEffect,
  // useRef,
  useCallback,
  type ReactNode,
} from 'react';

// Helper functions for account lock status
export const checkAccountLockStatus = (): {
  locked: boolean;
  retryAfter?: number;
  message?: string;
} => {
  const lockUntil = localStorage.getItem('accountLockedUntil');
  const remainingAttempts = localStorage.getItem('remainingAttempts');

  if (lockUntil) {
    const lockTime = new Date(lockUntil).getTime();
    const now = Date.now();

    if (lockTime > now) {
      const retryAfter = Math.ceil((lockTime - now) / 1000);
      return {
        locked: true,
        retryAfter,
        message: `Account temporarily locked. Try again in ${formatTimeRemaining(retryAfter)}.`,
      };
    } else {
      localStorage.removeItem('accountLockedUntil');
    }
  }

  if (remainingAttempts) {
    const attempts = parseInt(remainingAttempts);
    if (attempts < 5) {
      return {
        locked: false,
        message: `${attempts} attempt${attempts !== 1 ? 's' : ''} remaining before account lock.`,
      };
    }
    localStorage.removeItem('remainingAttempts');
  }

  return { locked: false };
};

export const formatTimeRemaining = (seconds: number): string => {
  const minutes = Math.ceil(seconds / 60);
  if (minutes < 60) {
    return `${minutes} minute${minutes !== 1 ? 's' : ''}`;
  }
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  if (remainingMinutes === 0) {
    return `${hours} hour${hours !== 1 ? 's' : ''}`;
  }
  return `${hours} hour${hours !== 1 ? 's' : ''} ${remainingMinutes} minute${remainingMinutes !== 1 ? 's' : ''}`;
};

export const clearLockStorage = (): void => {
  localStorage.removeItem('accountLockedUntil');
  localStorage.removeItem('remainingAttempts');
};

// Debounce utility
// function debounce<T extends (...args: any[]) => any>(
//   func: T,
//   wait: number,
// ): (...args: Parameters<T>) => void {
//   let timeout: NodeJS.Timeout | null = null;

//   return function executedFunction(...args: Parameters<T>) {
//     const later = () => {
//       timeout = null;
//       func(...args);
//     };

//     if (timeout) clearTimeout(timeout);
//     timeout = setTimeout(later, wait);
//   };
// }

// Rate limiter utility
// class RateLimiter {
//   private lastCall: number = 0;
//   private minInterval: number;

//   constructor(minIntervalMs: number = 2000) {
//     this.minInterval = minIntervalMs;
//   }

//   canMakeRequest(): boolean {
//     const now = Date.now();
//     if (now - this.lastCall >= this.minInterval) {
//       this.lastCall = now;
//       return true;
//     }
//     return false;
//   }

//   reset() {
//     this.lastCall = 0;
//   }
// }

// Types
interface LockStatus {
  locked: boolean;
  retryAfter?: number;
  message?: string;
}

interface AuthError {
  message: string;
  code?: string;
  retryAfter?: number;
  remainingAttempts?: number;
  lockUntil?: string;
}

interface UserProfile {
  phone?: string;
  location?: string;
  bio?: string;
  avatar?: string;
}

interface UserPreferences {
  notifications?: boolean;
  darkMode?: boolean;
  emailUpdates?: boolean;
  jobAlerts?: boolean;
  securityAlerts?: boolean;
  loginAlerts?: boolean;
  suspiciousActivityAlerts?: boolean;
  passwordChangeAlerts?: boolean;
  twoFactorAlerts?: boolean;
}
interface SubscriptionState {
  subscriptions?: {
    isWhitelisted?: boolean;
  };
  whitelist?: {
    isActive?: boolean;
  };
  capabilities?: {
    canPostJobs?: boolean;
  };
}

// Core User interface (matching your backend)
interface User {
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
  preferences?: UserPreferences;
  subscriptionState?: SubscriptionState;
}

interface AuthResponse {
  user: User;
  token: string;
}

interface ApiResponse {
  success: boolean;
  message: string;
  code?: string;
}

interface CheckAccountStatusResponse {
  deactivated: boolean;
  deactivatedAt?: string;
  deactivationType?: string;
  canBeReactivated?: boolean;
  exists?: boolean;
  active?: boolean;
  reason?: string;
}

interface LoginResult {
  success: boolean;
  error?: any;
  locked?: boolean;
  retryAfter?: number;
  remainingAttempts?: number;
  requiresVerification?: boolean;
  accountDeactivated?: boolean;
  deactivatedAt?: string;
  deactivationType?: string;
  canBeReactivated?: boolean;
}

interface AuthContextType {
  // State
  user: User | null;
  loading: boolean;
  error: AuthError | null;
  isAuthenticated: boolean;
  rateLimited: boolean;
  retryAfter: number;
  countdown: number | null;
  lockStatus: LockStatus;

  // Core Auth methods
  register: (name: string, email: string, password: string) => Promise<void>;
  login: (email: string, password: string) => Promise<LoginResult>;
  logout: () => Promise<void>;
  refreshToken: (refreshToken: string) => Promise<AuthResponse>;
  verifyResetToken: (token: string) => Promise<boolean>;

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
  updateUserProfile: (profileData: {
    name?: string;
    email?: string;
    phone?: string;
    location?: string;
    bio?: string;
    avatar?: string;
  }) => Promise<{ success: boolean; message?: string }>;
  changePassword: (
    currentPassword: string,
    newPassword: string,
  ) => Promise<ApiResponse>;
  deactivateAccount: () => Promise<ApiResponse>;

  // Password reset
  requestPasswordReset: (email: string) => Promise<void>;
  forgotPassword: (email: string) => Promise<ApiResponse>;
  resetPassword: (token: string, newPassword: string) => Promise<ApiResponse>;

  // Email verification
  verifyEmail: (token: string) => Promise<ApiResponse>;
  resendVerificationEmail: (email: string) => Promise<void>;

  // Account status
  checkAccountStatus: (email: string) => Promise<CheckAccountStatusResponse>;
  isAccountActive: () => boolean;
  checkAndRefreshUserStatus: () => Promise<{
    isValid: boolean;
    needsReauth?: boolean;
    user?: User;
    message?: string;
  }>;

  // Account reactivation
  requestAccountReactivation: (email: string) => Promise<void>;
  completeAccountReactivation: (
    token: string,
    newPassword: string,
  ) => Promise<void>;

  // Lock status management
  checkLockStatus: () => LockStatus;
  clearLockStatus: () => void;
  updateLockStatus: (status: LockStatus) => void;

  // Preferences
  getPreferences: () => UserPreferences;
  updatePreferences: (preferences: UserPreferences) => Promise<void>;

  // Utilities
  clearError: () => void;
  isTokenValid: () => boolean;
  refreshUser: () => Promise<void>;
  apiRequest: <T = any>(
    endpoint: string,
    options?: RequestInit,
    retryCount?: number,
  ) => Promise<T>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// API base URL
const API_BASE = import.meta.env.VITE_API_URL;

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<AuthError | null>(null);
  const [rateLimited, setRateLimited] = useState<boolean>(false);
  const [retryAfter, setRetryAfter] = useState<number>(0);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [lockStatus, setLockStatus] = useState<LockStatus>({ locked: false });
  const [countdown, setCountdown] = useState<number | null>(null);

  const clearError = () => setError(null);

  // Initialize auth state
  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (token && userData) {
      try {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        setIsAuthenticated(true);
      } catch {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    }

    // Check lock status on mount
    const status = checkAccountLockStatus();
    setLockStatus(status);
    if (status.locked && status.retryAfter) {
      startCountdown(status.retryAfter);
    }
  }, []);

  // Countdown timer
  const startCountdown = (seconds: number) => {
    setCountdown(seconds);
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev === null || prev <= 1) {
          clearInterval(interval);
          clearLockStatus();
          return null;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  };

  // API request helper
  const apiRequest = useCallback(
    async <T = any,>(
      endpoint: string,
      options: RequestInit = {},
      retryCount = 0,
    ): Promise<T> => {
      const token = localStorage.getItem('token') || user?.token;
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };

      // Add Authorization header for protected endpoints
      if (
        token &&
        !endpoint.includes('/auth/login') &&
        !endpoint.includes('/auth/register')
      ) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      try {
        const response = await fetch(`${API_BASE}${endpoint}`, {
          ...options,
          headers,
        });

        if (response.status === 304) {
          return { success: true, fromCache: true } as T;
        }

        if (response.status === 429) {
          const waitTime = 2000; // 2 seconds
          if (retryCount < 2) {
            await new Promise((resolve) => setTimeout(resolve, waitTime));
            return apiRequest<T>(endpoint, options, retryCount + 1);
          } else {
            throw new Error(
              `Rate limited. Please try again in ${waitTime / 1000} seconds.`,
            );
          }
        }

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(
            errorData.message ||
              `Request failed with status ${response.status}`,
          );
        }

        setRateLimited(false);
        setRetryAfter(0);

        return response.json();
      } catch (err: any) {
        const errorMessage = err.message || 'An unexpected error occurred';

        if (
          err.message?.includes('401') ||
          err.message?.includes('Unauthorized')
        ) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          setUser(null);
          setIsAuthenticated(false);
        }

        if (
          err.message?.includes('429') ||
          err.message?.includes('rate limit')
        ) {
          setRateLimited(true);
          const retryMatch = err.message.match(/retry after[:\s]*(\d+)/i);
          if (retryMatch) {
            setRetryAfter(parseInt(retryMatch[1]));
          } else {
            setRetryAfter(5);
          }
        }

        setError({ message: errorMessage });
        throw err;
      }
    },
    [user],
  );

  // Auth methods
  const register = async (name: string, email: string, password: string) => {
    setLoading(true);
    clearError();

    try {
      const response = await apiRequest<AuthResponse>('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ name, email, password }),
      });

      localStorage.setItem('token', response.token);
      localStorage.setItem('user', JSON.stringify(response.user));
      setUser(response.user);
      setIsAuthenticated(true);
    } catch (err) {
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const login = async (
    email: string,
    password: string,
  ): Promise<LoginResult> => {
    setLoading(true);
    clearError();

    try {
      // Check account status first
      const accountStatus = await checkAccountStatus(email);
      if (accountStatus.deactivated) {
        return {
          success: false,
          accountDeactivated: true,
          deactivatedAt: accountStatus.deactivatedAt,
          deactivationType: accountStatus.deactivationType,
          canBeReactivated: accountStatus.canBeReactivated,
        };
      }

      const response = await apiRequest<AuthResponse>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });

      localStorage.setItem('token', response.token);
      localStorage.setItem('user', JSON.stringify(response.user));
      setUser(response.user);
      setIsAuthenticated(true);
      clearLockStorage();

      return { success: true };
    } catch (err: any) {
      // Handle account lock errors
      if (err.code === 'ACCOUNT_LOCKED') {
        const lockStatus = {
          locked: true,
          retryAfter: err.retryAfter || 1800,
          message: err.message || 'Account temporarily locked.',
        };
        updateLockStatus(lockStatus);

        if (err.retryAfter) {
          localStorage.setItem(
            'accountLockedUntil',
            new Date(Date.now() + err.retryAfter * 1000).toISOString(),
          );
        }

        return {
          success: false,
          locked: true,
          retryAfter: err.retryAfter,
          error: err,
        };
      }

      // Handle remaining attempts
      if (
        err.code === 'INVALID_CREDENTIALS' &&
        err.remainingAttempts !== undefined
      ) {
        const remainingAttempts = err.remainingAttempts;
        localStorage.setItem('remainingAttempts', remainingAttempts.toString());

        updateLockStatus({
          locked: false,
          message: `${remainingAttempts} attempt${remainingAttempts !== 1 ? 's' : ''} remaining before account lock.`,
        });

        return {
          success: false,
          remainingAttempts,
          error: err,
        };
      }

      // Handle email verification
      if (err.code === 'EMAIL_NOT_VERIFIED') {
        return {
          success: false,
          requiresVerification: true,
          error: err,
        };
      }

      return {
        success: false,
        error: err,
      };
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      if (isAuthenticated) {
        await apiRequest<ApiResponse>('/auth/logout', { method: 'POST' });
      }
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setUser(null);
      setIsAuthenticated(false);
    }
  };

  const refreshToken = async (refreshToken: string) => {
    const response = await apiRequest<AuthResponse>('/auth/refresh-token', {
      method: 'POST',
      body: JSON.stringify({ token: refreshToken }),
    });

    localStorage.setItem('token', response.token);
    localStorage.setItem('user', JSON.stringify(response.user));
    setUser(response.user);
    setIsAuthenticated(true);

    return response;
  };

  const verifyResetToken = async (token: string): Promise<boolean> => {
    try {
      const data = await apiRequest<{ valid: boolean }>(
        '/auth/verify-reset-token',
        {
          method: 'POST',
          body: JSON.stringify({ token }),
        },
      );
      return data.valid === true;
    } catch {
      return false;
    }
  };

  // User management
  const getCurrentUser = async (): Promise<User> => {
    const response = await apiRequest<User>('/auth/me');
    localStorage.setItem('user', JSON.stringify(response));
    setUser(response);
    return response;
  };

  const updateProfile = async (data: {
    name?: string;
    email?: string;
    phone?: string;
    location?: string;
    bio?: string;
    avatar?: string;
  }): Promise<User> => {
    const response = await apiRequest<User>('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(data),
    });

    localStorage.setItem('user', JSON.stringify(response));
    setUser(response);
    return response;
  };

  const updateUserProfile = async (profileData: {
    name?: string;
    email?: string;
    phone?: string;
    location?: string;
    bio?: string;
    avatar?: string;
  }): Promise<{ success: boolean; message?: string }> => {
    setLoading(true);
    clearError();

    try {
      const statusCheck = await checkAndRefreshUserStatus();
      if (!statusCheck.isValid && statusCheck.needsReauth) {
        throw new Error(
          statusCheck.message || 'Please log in again to refresh your session.',
        );
      }

      if (profileData.email && profileData.email !== user?.email) {
        const emailStatus = await checkAccountStatus(profileData.email);
        if (emailStatus.exists && emailStatus.active) {
          throw new Error(
            'This email is already associated with an active account.',
          );
        }
      }

      const response = await apiRequest<{ user: User }>('/auth/profile', {
        method: 'PUT',
        body: JSON.stringify(profileData),
      });

      setUser((prev) => {
        if (!prev) return null;
        const updatedUser = {
          ...prev,
          name: response.user?.name || prev.name,
          email: response.user?.email || prev.email,
          profile: {
            ...prev.profile,
            ...(response.user?.profile || {}),
          },
        };
        localStorage.setItem('user', JSON.stringify(updatedUser));
        return updatedUser;
      });

      return {
        success: true,
        message: 'Profile updated successfully!',
      };
    } catch (err: any) {
      setError({ message: err.message });
      return {
        success: false,
        message: err.message,
      };
    } finally {
      setLoading(false);
    }
  };

  const changePassword = async (
    currentPassword: string,
    newPassword: string,
  ) => {
    return apiRequest<ApiResponse>('/auth/change-password', {
      method: 'POST',
      body: JSON.stringify({ currentPassword, newPassword }),
    });
  };

  const deactivateAccount = async () => {
    const response = await apiRequest<ApiResponse>('/auth/deactivate', {
      method: 'POST',
    });

    await logout();
    return response;
  };

  // Password reset
  const requestPasswordReset = async (email: string) => {
    setLoading(true);
    clearError();

    try {
      await apiRequest('/auth/forgot-password', {
        method: 'POST',
        body: JSON.stringify({ email }),
      });
    } catch (err) {
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const forgotPassword = async (email: string) => {
    return apiRequest<ApiResponse>('/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  };

  const resetPassword = async (token: string, newPassword: string) => {
    return apiRequest<ApiResponse>('/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify({ token, newPassword }),
    });
  };

  // Email verification
  const verifyEmail = async (token: string) => {
    return apiRequest<ApiResponse>(`/auth/verify-email?token=${token}`);
  };

  const resendVerificationEmail = async (email: string) => {
    setLoading(true);
    clearError();

    try {
      await apiRequest('/auth/resend-verification', {
        method: 'POST',
        body: JSON.stringify({ email }),
      });
    } catch (err) {
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Account status
  const checkAccountStatus = async (
    email: string,
  ): Promise<CheckAccountStatusResponse> => {
    try {
      return await apiRequest<CheckAccountStatusResponse>(
        '/auth/check-account-status',
        {
          method: 'POST',
          body: JSON.stringify({ email }),
        },
      );
    } catch {
      return {
        deactivated: false,
        exists: false,
        active: false,
      };
    }
  };

  const isAccountActive = (): boolean => {
    return user?.active !== false;
  };

  const checkAndRefreshUserStatus = async () => {
    try {
      const response = await apiRequest<{
        user: User;
        needsTokenRefresh: boolean;
        isActive: boolean;
      }>('/auth/check-status');

      if (!response.isActive) {
        return {
          isValid: false,
          needsReauth: true,
          message: 'Your account is not active. Please contact support.',
        };
      }

      if (response.needsTokenRefresh) {
        const tokenRefreshed = await refreshToken(user?.token || '');
        if (!tokenRefreshed) {
          logout();
          return {
            isValid: false,
            needsReauth: true,
            message: 'Session expired. Please log in again.',
          };
        }
      }

      return {
        isValid: true,
        user: response.user,
      };
    } catch (err: any) {
      return {
        isValid: false,
        needsReauth:
          err.message?.includes('deactivated') ||
          err.message?.includes('token'),
        message: err.message,
      };
    }
  };

  // Account reactivation
  const requestAccountReactivation = async (email: string) => {
    setLoading(true);
    clearError();

    try {
      await apiRequest('/auth/reactivate-request', {
        method: 'POST',
        body: JSON.stringify({ email }),
      });
    } catch (err) {
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const completeAccountReactivation = async (
    token: string,
    newPassword: string,
  ) => {
    setLoading(true);
    clearError();

    try {
      const data = await apiRequest<{ user: any; token: string }>(
        '/auth/reactivate-complete',
        {
          method: 'POST',
          body: JSON.stringify({ token, newPassword }),
        },
      );

      const userData: User = {
        id: data.user.id,
        email: data.user.email,
        name: data.user.name,
        role: data.user.role,
        isWhitelisted: data.user.isWhitelisted || false,
        subscribed: data.user.subscribed || false,
        emailVerified: data.user.emailVerified || false,
        active: true,
        token: data.token,
        createdAt: data.user.createdAt ?? '',
        profile: data.user.profile ?? {},
        preferences: data.user.preferences || {},
      };

      setUser(userData);
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(userData));
      setIsAuthenticated(true);
    } catch (err) {
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Lock status management
  const checkLockStatus = (): LockStatus => {
    const status = checkAccountLockStatus();
    setLockStatus(status);
    return status;
  };

  const clearLockStatus = (): void => {
    clearLockStorage();
    setLockStatus({ locked: false });
    setCountdown(null);
  };

  const updateLockStatus = (status: LockStatus) => {
    setLockStatus(status);
    if (status.locked && status.retryAfter) {
      startCountdown(status.retryAfter);
    }
  };

  // Preferences
  const getPreferences = (): UserPreferences => {
    const savedPreferences = localStorage.getItem('userPreferences');
    if (savedPreferences) {
      return JSON.parse(savedPreferences);
    }

    return {
      notifications: true,
      darkMode: false,
      emailUpdates: true,
      jobAlerts: true,
      securityAlerts: true,
      loginAlerts: true,
      suspiciousActivityAlerts: true,
      passwordChangeAlerts: true,
      twoFactorAlerts: true,
    };
  };

  const updatePreferences = async (preferences: UserPreferences) => {
    localStorage.setItem('userPreferences', JSON.stringify(preferences));

    if (user) {
      setUser((prev) => (prev ? { ...prev, preferences } : null));

      const userData = localStorage.getItem('user');
      if (userData) {
        const parsedUser = JSON.parse(userData);
        const updatedUser = { ...parsedUser, preferences };
        localStorage.setItem('user', JSON.stringify(updatedUser));
      }
    }
  };

  // Utilities
  const isTokenValid = (): boolean => {
    const token = localStorage.getItem('token');
    if (!token) return false;
    const parts = token.split('.');
    return parts.length === 3;
  };

  const refreshUser = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;

      const response = await fetch(`${API_BASE}/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.ok) {
        const userData = await response.json();
        setUser((prev) => (prev ? { ...prev, ...userData } : userData));

        const currentUser = localStorage.getItem('user');
        if (currentUser) {
          const parsedUser = JSON.parse(currentUser);
          const updatedUser = { ...parsedUser, ...userData };
          localStorage.setItem('user', JSON.stringify(updatedUser));
        }
      }
    } catch (err) {
      console.error('Error refreshing user:', err);
    }
  };

  const contextValue: AuthContextType = {
    // State
    user,
    loading,
    error,
    isAuthenticated,
    rateLimited,
    retryAfter,
    countdown,
    lockStatus,

    // Core Auth methods
    register,
    login,
    logout,
    refreshToken,
    verifyResetToken,

    // User management
    getCurrentUser,
    updateProfile,
    updateUserProfile,
    changePassword,
    deactivateAccount,

    // Password reset
    requestPasswordReset,
    forgotPassword,
    resetPassword,

    // Email verification
    verifyEmail,
    resendVerificationEmail,

    // Account status
    checkAccountStatus,
    isAccountActive,
    checkAndRefreshUserStatus,

    // Account reactivation
    requestAccountReactivation,
    completeAccountReactivation,

    // Lock status management
    checkLockStatus,
    clearLockStatus,
    updateLockStatus,

    // Preferences
    getPreferences,
    updatePreferences,

    // Utilities
    clearError,
    isTokenValid,
    refreshUser,
    apiRequest,
  };

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
