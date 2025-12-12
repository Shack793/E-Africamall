import apiClient from './axiosConfig';

export interface RegisterPayload {
  email: string;
  password: string;
  phone: string;
  firstName: string;
  lastName: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface User {
  id: string;
  email: string;
  role: string;
  customerId?: number;
  vendorId?: null;
}

export interface AuthResponse {
  statusCode: number;
  data: {
    access_token: string;
    user: User;
  };
}

export interface AuthError {
  statusCode: number;
  message: string;
  error?: string;
}

/**
 * Register a new customer
 */
export const registerCustomer = async (payload: RegisterPayload): Promise<AuthResponse> => {
  try {
    console.log('📝 Register Customer - Payload:', payload);
    const response = await apiClient.post<AuthResponse>(
      '/auth/customer/register',
      payload
    );
    console.log('✅ Registration Success:', response.data);
    return response.data;
  } catch (error: any) {
    const errorData = error.response?.data || {};
    const errorMessage = errorData.message || error.message || 'Registration failed';
    console.error('❌ Registration Error:', {
      statusCode: error.response?.status,
      errorMessage,
      fullError: errorData,
      payload,
      timestamp: new Date().toISOString(),
    });
    throw new Error(errorMessage);
  }
};

/**
 * Login a customer
 */
export const loginCustomer = async (payload: LoginPayload): Promise<AuthResponse> => {
  try {
    console.log('🔐 Login Customer - Payload:', payload);
    const response = await apiClient.post<AuthResponse>(
      '/auth/customer/login',
      payload
    );
    console.log('✅ Login Success:', response.data);
    return response.data;
  } catch (error: any) {
    const errorData = error.response?.data || {};
    const errorMessage = errorData.message || error.message || 'Login failed';
    console.error('❌ Login Error:', {
      statusCode: error.response?.status,
      errorMessage,
      fullError: errorData,
      payload,
      timestamp: new Date().toISOString(),
    });
    throw new Error(errorMessage);
  }
};

/**
 * Store auth tokens and user data in localStorage
 */
export const storeAuthData = (authData: AuthResponse) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('access_token', authData.data.access_token);
    localStorage.setItem('user', JSON.stringify(authData.data.user));
  }
};

/**
 * Get stored auth token
 */
export const getAuthToken = (): string | null => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('access_token');
  }
  return null;
};

/**
 * Get stored user data
 */
export const getStoredUser = (): User | null => {
  if (typeof window !== 'undefined') {
    const userJson = localStorage.getItem('user');
    return userJson ? JSON.parse(userJson) : null;
  }
  return null;
};

/**
 * Clear auth data
 */
export const clearAuthData = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
  }
};

/**
 * Check if user is authenticated
 */
export const isAuthenticated = (): boolean => {
  return getAuthToken() !== null;
};
