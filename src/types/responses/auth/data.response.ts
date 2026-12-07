import {
  ChangePasswordDTO,
  CreateManagerDto,
  ForgotPasswordDTO,
  ResetPasswordDTO,
  UpdateProfileDTO,
} from '../../dtos/auth/dto';
import { BaseResponse } from '../../types/base/base.type';
import { MediaData } from '../media/data.response';

export interface AuthDetail {
  id: string;
  email: string;
  username?: string;
  avatar?: MediaData;
  first_name: string;
  role: string;
  last_name: string;
  phone_number: string;
  lastLogin: Date | string;
  created_at: Date | string;
  updated_at: Date | string;
}

export type AuthDetailData = BaseResponse<AuthDetail>;

export interface AuthResponse<T = any> {
  response: Response;
  data: T;
}

export interface CookieOptions {
  expires?: number;
  secure?: boolean;
  sameSite?: 'Strict' | 'Lax' | 'None';
}

export interface AuthState {
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
  userInfo: AuthDetail | null;
  accessToken: string | null;
  tokenExpiresAt: number | null;
  isRefreshing: boolean;

  clearError: () => void;
  initializeAuth: () => Promise<void>;
  scheduleTokenRefresh: () => void;
  clearTokenRefresh: () => void;
  login: (username: string, password: string) => Promise<boolean>;
  register: (userData: CreateManagerDto) => Promise<boolean>;
  updateProfile: (data: UpdateProfileDTO) => Promise<boolean>;
  changePassword: (data: ChangePasswordDTO) => Promise<boolean>;
  forgotPassword: (data: ForgotPasswordDTO) => Promise<boolean>;
  resetPassword: (data: ResetPasswordDTO) => Promise<boolean>;
  fetchUserInfo: () => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: (shouldRedirect?: boolean) => Promise<void>;
  checkAdmin: (shouldRedirect?: boolean) => Promise<void>;
  setAccessToken: (token: string | null) => void;

  // Methods for proactive token refresh
  getTokenExpiryFromJWT: (token: string) => number | null;
  isTokenNearExpiry: () => boolean;
  isTokenExpired: () => boolean;
  shouldRefreshToken: () => boolean;
  refreshTokenIfNeeded: (retryCount?: number) => Promise<boolean>;
  verifyAndRefreshAuth: (requiredRole?: string) => Promise<boolean>;
  handleAuthFailure: () => void;
}

export interface UserAction {
  type: string;
  userId: string;
  actionAt: Date | string;
}

export interface UserData {
  last_name: string;
  first_name: string;
  id: string;
  username: string;
}
export interface Avatar {
  id: string;
  name: string;
  url: string;
  type: string;
  status: string;
  created_at: string;
  updated_at: string;
}
export interface UserResponse {
  id: string;
  username: string;
  first_name: string;
  email: string;
  last_name: string;
  phone_number?: string;
  role: string;
  avatar?: Avatar;
  created_at?: Date | string;
  updatedAt?: Date | string;
}

export interface LoginHistoryResponse {
  id: number;
  device_name: string;
  device_type: string;
  ip_address: string;
  location: string | null;
  login_at: Date | string;
  reason: string | null;
  session_id: number;
  status: string;
  user_agent: string;
  user_id: number;
  username: string;
}
