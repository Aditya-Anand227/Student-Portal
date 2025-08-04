import { PORTAL_URL } from '@env';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios, { AxiosError, AxiosRequestConfig } from 'axios';

const BASE_URL = PORTAL_URL;

export const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  async (config) => {
    let token = await AsyncStorage.getItem('auth_token');
    // Remove extra quotes if present
    if (token && token.startsWith('"') && token.endsWith('"')) {
      token = token.substring(1, token.length - 1);
    }
    if (token) {
      config.headers = config.headers || {};
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    // Print headers for token validation endpoint
    if (config.url && config.url.includes('/wp-json/learnpress/v1/token/validate')) {
      console.log('Token validation request headers:', config.headers);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    // Handle specific error cases
    if (error.response?.status === 401) {
      // Handle unauthorized
      console.error('Authentication error:', error.response.data);
    } else if (error.response?.status === 404) {
      console.error('Resource not found:', {
        url: error.config?.url,
        method: error.config?.method,
        data: error.response.data
      });
    }
    
    // Log detailed error information
    console.error('API Error:', {
      status: error.response?.status,
      statusText: error.response?.statusText,
      url: error.config?.url,
      method: error.config?.method,
      data: error.response?.data
    });
    
    return Promise.reject(error);
  }
);

// Generic API request function
export const apiRequest = async <T>(config: AxiosRequestConfig): Promise<T> => {
  try {
    const response = await apiClient(config);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      // Handle Axios specific errors
      const status = error.response?.status;
      const message = error.response?.data?.message || error.message;
      
      console.error(`API Request Failed: ${status} - ${message}`);
      
      // You can add custom error handling based on status codes
      if (status === 404) {
        throw new Error(`Resource not found: ${config.url}`);
      }
    }
    
    // Re-throw the error for the caller to handle
    throw error;
  }
}; 