import axios, { AxiosError, AxiosRequestConfig, AxiosResponse } from 'axios';
import { tokenManager } from '../store/auth';
import { baseURL } from './api';

/**
 * ==========================
 * 📌 @API Auth API
 * ==========================
 *
 * @desc Auth API Request
 */
const authApi = () => {
  return axios.create({
    baseURL: baseURL,
    withCredentials: true,
    timeout: 15000,
    transformResponse: [
      (data) => {
        // IMPORTANT: data is still a string here, not parsed yet
        if (typeof data === 'string') {
          // Check if response is HTML (error page)
          if (
            data.trim().startsWith('<!DOCTYPE') ||
            data.trim().startsWith('<html')
          ) {
            console.error(
              '[ERROR] Received HTML instead of JSON. Backend might be down or URL is incorrect.'
            );
            throw new Error(
              'Backend returned HTML instead of JSON. Please check if backend is running.'
            );
          }

          try {
            // Use regex to wrap large numbers in quotes before parsing
            const jsonString = data.replace(
              /"(id|service_id)":\s*(\d{16,})/g,
              '"$1":"$2"'
            );
            return JSON.parse(jsonString);
          } catch (e) {
            console.error('JSON parse error:', e);
            console.error('Response data:', data.substring(0, 200)); // Log first 200 chars
            throw new Error('Failed to parse JSON response');
          }
        }
        return data;
      },
    ],
  });
};

const getAuthHeaders = (): Record<string, string> => {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  // Try to get token from tokenManager first (for iframe apps)
  const token = tokenManager.getAuthToken();

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
    return headers;
  }

  // Fallback to localStorage (for standalone apps)
  if (typeof window !== 'undefined') {
    const authStorage = localStorage.getItem('auth-storage');
    if (authStorage) {
      try {
        const { state } = JSON.parse(authStorage);
        if (state?.accessToken) {
          headers['Authorization'] = `Bearer ${state.accessToken}`;
        } else {
          console.warn('[WARNING] No access token found in auth storage');
        }
      } catch (e) {
        console.error('[ERROR] Error parsing auth storage:', e);
      }
    } else {
      console.warn('[WARNING] No auth storage found');
    }
  }

  return headers;
};

/**
 * ==========================
 * 📌 @API User API
 * ==========================
 */
export const handleAPI = async <T = any>(
  url: string,
  method: 'POST' | 'PATCH' | 'PUT' | 'GET' | 'DELETE' = 'GET',
  data?: any,
  customHeaders?: Record<string, string>
): Promise<T> => {
  try {
    const apiInstance = authApi();
    const authHeaders = getAuthHeaders();

    const config: AxiosRequestConfig = {
      url,
      method,
      headers: { ...authHeaders, ...customHeaders },
    };

    if (method !== 'GET' && data) {
      config.data = data;
    } else if (method === 'GET' && data) {
      config.params = data;
    }

    const response: AxiosResponse = await apiInstance(config);

    return response.data;
  } catch (error) {
    const axiosError = error as AxiosError;

    if (axiosError.response) {
      console.error('[ERROR] API ERROR:', {
        url: `${baseURL}${url}`,
        method,
        status: axiosError.response.status,
        statusText: axiosError.response.statusText,
        data: axiosError.response.data,
        timestamp: new Date().toISOString(),
      });
    } else if (axiosError.request) {
      console.error('[ERROR] API ERROR (NO RESPONSE):', {
        url: `${baseURL}${url}`,
        method,
        message: axiosError.message,
        timestamp: new Date().toISOString(),
      });
    } else {
      console.error('[ERROR] API ERROR (SETUP):', {
        url: `${baseURL}${url}`,
        method,
        message: axiosError.message,
        timestamp: new Date().toISOString(),
      });
    }

    throw error;
  }
};
