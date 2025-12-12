// Type Definitions for Authentication

/**
 * User Registration Payload
 */
export interface RegisterPayload {
  email: string;
  password: string;
  phone: string;
  firstName: string;
  lastName: string;
}

/**
 * User Login Payload
 */
export interface LoginPayload {
  email: string;
  password: string;
}

/**
 * User Object returned from API
 */
export interface User {
  id: string;
  email: string;
  role: string; // 'customer', 'vendor', 'admin', etc.
  customerId?: number;
  vendorId?: null | string;
}

/**
 * API Response for Auth endpoints
 */
export interface AuthResponse {
  statusCode: number; // 200 for login, 201 for register
  data: {
    access_token: string; // JWT token
    user: User; // User object
  };
}

/**
 * Error response from API
 */
export interface AuthError {
  statusCode: number;
  message: string;
  error?: string;
}

/**
 * LocalStorage Auth Data Structure
 */
export interface StoredAuthData {
  access_token: string;
  user: User;
}

/**
 * Form Submission State
 */
export interface FormState {
  loading: boolean;
  error: string;
}

/**
 * Login Form State
 */
export interface LoginFormState extends FormState {
  email: string;
  password: string;
}

/**
 * Signup Form State
 */
export interface SignupFormState extends FormState {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}
