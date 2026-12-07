// ==============================================
// 📁 store/api.ts - OPTIMIZED VERSION WITH ERROR HANDLING
// ==============================================

import { baseURL, endpoints } from '@/src/apis';
import { AuthResponse } from '../types';
import {
  ChangePasswordDTO,
  CreateManagerDto,
  ForgotPasswordDTO,
  ResetPasswordDTO,
  UpdateProfileDTO,
} from '../types/dtos/auth/dto';
import {
  handleErrorResponse,
  isErrorResponse,
} from '../utils/helpers/error-handler';
import { logDebug, logError } from '../utils/logger';

export const AuthAPI = {
  getHeaders(token?: string): Headers {
    const headers = new Headers();
    headers.append('Content-Type', 'application/json');

    // Use provided token or get from localStorage
    const authToken =
      token ||
      (() => {
        if (typeof window !== 'undefined') {
          const authStorage = localStorage.getItem('auth-storage');
          if (authStorage) {
            try {
              const { state } = JSON.parse(authStorage);
              return state?.accessToken;
            } catch (e) {
              console.error('Error parsing auth storage:', e);
            }
          }
        }
        return null;
      })();

    if (authToken) {
      headers.append('Authorization', `Bearer ${authToken}`);
    }

    return headers;
  },

  // Simple headers without Authorization - for refresh endpoint
  getSimpleHeaders(): Headers {
    const headers = new Headers();
    headers.append('Content-Type', 'application/json');
    return headers;
  },

  async login(username: string, password: string): Promise<AuthResponse> {
    try {
      const fullUrl = `${baseURL}${endpoints.login}`;

      const response = await fetch(fullUrl, {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify({ username, password }),
        credentials: 'include',
      });

      const contentType = response.headers.get('content-type');

      let data;
      if (contentType && contentType.includes('application/json')) {
        data = await response.json();

        // Check if backend returned error code
        if (isErrorResponse(data)) {
          handleErrorResponse(data);
        }
      } else {
        const textData = await response.text();
        data = { error: 'Invalid response format', rawResponse: textData };
      }

      return { response, data };
    } catch (error) {
      console.error('Login API error:', error);
      throw new Error('Network error during login');
    }
  },

  async register(data: CreateManagerDto): Promise<AuthResponse> {
    try {
      const fullUrl = `${baseURL}${endpoints.register}`;

      const response = await fetch(fullUrl, {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify(data),
        credentials: 'include',
      });

      const contentType = response.headers.get('content-type');

      let responseData;
      if (contentType && contentType.includes('application/json')) {
        responseData = await response.json();

        // Check if backend returned error code
        if (isErrorResponse(responseData)) {
          handleErrorResponse(responseData);
        }
      } else {
        const textData = await response.text();
        responseData = {
          error: 'Invalid response format',
          rawResponse: textData,
        };
      }

      return { response, data: responseData };
    } catch (error) {
      console.error('Register API error:', error);
      throw new Error('Network error during registration');
    }
  },

  async update(data: UpdateProfileDTO): Promise<AuthResponse> {
    try {
      const fullUrl = `${baseURL}${endpoints.profile}`;

      const response = await fetch(fullUrl, {
        method: 'PUT',
        headers: this.getHeaders(),
        body: JSON.stringify(data),
        credentials: 'include',
      });

      const contentType = response.headers.get('content-type');

      let responseData;
      if (contentType && contentType.includes('application/json')) {
        responseData = await response.json();

        // Check if backend returned error code
        if (isErrorResponse(responseData)) {
          handleErrorResponse(responseData);
        }
      } else {
        const textData = await response.text();
        responseData = {
          error: 'Invalid response format',
          rawResponse: textData,
        };
      }

      return { response, data: responseData };
    } catch (error) {
      console.error('Update profile API error:', error);
      throw new Error('Network error during update');
    }
  },

  async change_password(data: ChangePasswordDTO): Promise<any> {
    try {
      const fullUrl = `${baseURL}${endpoints.change_password}`;

      const response = await fetch(fullUrl, {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify(data),
        credentials: 'include',
      });

      const contentType = response.headers.get('content-type');

      let responseData;
      if (contentType && contentType.includes('application/json')) {
        responseData = await response.json();

        // Check if backend returned error code
        if (isErrorResponse(responseData)) {
          handleErrorResponse(responseData);
        }
      } else {
        const textData = await response.text();
        responseData = {
          error: 'Invalid response format',
          rawResponse: textData,
        };
      }

      return { response, data: responseData };
    } catch (error) {
      console.error('Change password API error:', error);
      throw new Error('Network error during password change');
    }
  },

  async forgot_password(data: ForgotPasswordDTO): Promise<any> {
    try {
      const fullUrl = `${baseURL}${endpoints.forgot_password}`;

      const response = await fetch(fullUrl, {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify(data),
        credentials: 'include',
      });

      const contentType = response.headers.get('content-type');

      let responseData;
      if (contentType && contentType.includes('application/json')) {
        responseData = await response.json();

        // Check if backend returned error code
        if (isErrorResponse(responseData)) {
          handleErrorResponse(responseData);
        }
      } else {
        const textData = await response.text();
        responseData = {
          error: 'Invalid response format',
          rawResponse: textData,
        };
      }

      return { response, data: responseData };
    } catch (error) {
      console.error('Forgot password API error:', error);
      throw new Error('Network error during forgot password');
    }
  },

  async reset_password(data: ResetPasswordDTO): Promise<any> {
    try {
      const fullUrl = `${baseURL}${endpoints.reset_password}`;

      const response = await fetch(fullUrl, {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify(data),
        credentials: 'include',
      });

      const contentType = response.headers.get('content-type');

      let responseData;
      if (contentType && contentType.includes('application/json')) {
        responseData = await response.json();

        // Check if backend returned error code
        if (isErrorResponse(responseData)) {
          handleErrorResponse(responseData);
        }
      } else {
        const textData = await response.text();
        responseData = {
          error: 'Invalid response format',
          rawResponse: textData,
        };
      }

      return { response, data: responseData };
    } catch (error) {
      console.error('Reset password API error:', error);
      throw new Error('Network error during password reset');
    }
  },

  async logout(): Promise<AuthResponse> {
    try {
      const response = await fetch(`${baseURL}${endpoints.logout}`, {
        method: 'POST',
        headers: this.getHeaders(),
        credentials: 'include',
      });

      const data = await response.json();
      return { response, data };
    } catch (error) {
      console.error('Logout API error:', error);
      throw new Error('Network error during logout');
    }
  },

  async getCurrentUser(token?: string): Promise<AuthResponse> {
    try {
      const response = await fetch(`${baseURL}${endpoints.profile}`, {
        method: 'GET',
        headers: this.getHeaders(token),
        credentials: 'include',
      });
      logDebug('getCurrentUser HTTP status:', response.status);
      const data = await response.json();

      logDebug('getCurrentUser response data:', data);
      return { response, data };
    } catch (error) {
      logError('GetCurrentUser API error:', error);
      throw new Error('Network error while fetching user data');
    }
  },

  async refreshToken(): Promise<AuthResponse> {
    try {
      const response = await fetch(`${baseURL}${endpoints.refresh}`, {
        method: 'POST',
        headers: this.getSimpleHeaders(),
        credentials: 'include', // This sends the refresh_token cookie
      });

      const data = await response.json();
      logDebug('refreshToken HTTP status:', response.status);
      logDebug('refreshToken response data:', data);

      return { response, data };
    } catch (error) {
      console.error('RefreshToken API error:', error);
      logError('RefreshToken API error:', error);
      throw new Error('Network error while refreshing token');
    }
  },
};
